import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/conversation";
import ConversationLib "../lib/conversation";
import Inference "../lib/inference";

mixin (
  accessControlState : AccessControl.AccessControlState,
  conversationState : { var nextId : Nat },
  conversations : Map.Map<Nat, Types.Conversation>,
) {
  public shared ({ caller }) func startConversation(title : Text) : async Types.Conversation {
    ConversationLib.create(conversationState, conversations, caller, title);
  };

  public query ({ caller }) func listConversations() : async [Types.Conversation] {
    ConversationLib.listForOwner(conversations, caller);
  };

  public query ({ caller }) func getConversation(id : Nat) : async ?Types.Conversation {
    switch (conversations.get(id)) {
      case (?conversation) {
        if (Principal.equal(conversation.owner, caller)) { ?conversation } else { null };
      };
      case null { null };
    };
  };

  public shared ({ caller }) func appendVisitorMessage(id : Nat, text : Text) : async Types.Conversation {
    let conversation = conversations.get(id) ?? Runtime.trap("Conversation not found");
    if (not Principal.equal(conversation.owner, caller)) {
      Runtime.trap("Not authorized to modify this conversation");
    };
    ConversationLib.appendMessage(conversations, id, #visitor, text)
      ?? Runtime.trap("Conversation not found");
  };

  public shared ({ caller }) func appendAssistantReply(id : Nat, text : Text) : async Types.Conversation {
    let conversation = conversations.get(id) ?? Runtime.trap("Conversation not found");
    if (not Principal.equal(conversation.owner, caller)) {
      Runtime.trap("Not authorized to modify this conversation");
    };
    ConversationLib.appendMessage(conversations, id, #assistant, text)
      ?? Runtime.trap("Conversation not found");
  };

  // Persist the visitor's message, ask Dabbu (server-side prompt), persist the
  // reply, and return the reply text.
  public shared ({ caller }) func sendMessage(id : Nat, text : Text) : async Text {
    let conversation = conversations.get(id) ?? Runtime.trap("Conversation not found");
    if (not Principal.equal(conversation.owner, caller)) {
      Runtime.trap("Not authorized to modify this conversation");
    };
    let withVisitor = ConversationLib.appendMessage(conversations, id, #visitor, text)
      ?? Runtime.trap("Conversation not found");
    let reply = await* Inference.runChat<system>(withVisitor.messages);
    ignore ConversationLib.appendMessage(conversations, id, #assistant, reply);
    reply;
  };

  public query ({ caller }) func listAllConversations() : async [Types.Conversation] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return [];
    };
    ConversationLib.listAllNewestFirst(conversations);
  };
};
