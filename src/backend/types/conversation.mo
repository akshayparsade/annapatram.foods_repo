import Common "../types/common";

module {
  public type MessageRole = {
    #visitor;
    #assistant;
  };

  public type Message = {
    role : MessageRole;
    text : Text;
    createdAt : Common.Timestamp;
  };

  public type Conversation = {
    id : Nat;
    owner : Principal;
    title : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    messages : [Message];
  };
};
