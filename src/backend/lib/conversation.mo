import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Types "../types/conversation";

module {
  public type ConversationState = {
    var nextId : Nat;
  };

  public func create(
    state : ConversationState,
    conversations : Map.Map<Nat, Types.Conversation>,
    owner : Principal,
    title : Text,
  ) : Types.Conversation {
    let id = state.nextId;
    state.nextId := id + 1;
    let now = Time.now();
    let conversation : Types.Conversation = {
      id;
      owner;
      title;
      createdAt = now;
      updatedAt = now;
      messages = [];
    };
    conversations.add(id, conversation);
    conversation;
  };

  public func appendMessage(
    conversations : Map.Map<Nat, Types.Conversation>,
    id : Nat,
    role : Types.MessageRole,
    text : Text,
  ) : ?Types.Conversation {
    switch (conversations.get(id)) {
      case (?conversation) {
        let now = Time.now();
        let message : Types.Message = { role; text; createdAt = now };
        let updated : Types.Conversation = {
          id = conversation.id;
          owner = conversation.owner;
          title = conversation.title;
          createdAt = conversation.createdAt;
          updatedAt = now;
          messages = conversation.messages.concat([message]);
        };
        conversations.add(id, updated);
        ?updated;
      };
      case null { null };
    };
  };

  public func listForOwner(
    conversations : Map.Map<Nat, Types.Conversation>,
    owner : Principal,
  ) : [Types.Conversation] {
    let owned = conversations.values().toArray().filter(func c = Principal.equal(c.owner, owner));
    owned.sort(func(a, b) = Nat.compare(b.id, a.id));
  };

  public func countForOwner(
    conversations : Map.Map<Nat, Types.Conversation>,
    owner : Principal,
  ) : Nat {
    conversations.values().toArray().filter(func c = Principal.equal(c.owner, owner)).size();
  };

  public func listAllNewestFirst(
    conversations : Map.Map<Nat, Types.Conversation>,
  ) : [Types.Conversation] {
    let all = conversations.values().toArray();
    all.sort(func(a, b) = Nat.compare(b.id, a.id));
  };
};
