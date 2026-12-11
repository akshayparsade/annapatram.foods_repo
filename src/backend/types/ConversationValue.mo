import Entity "mo:caffeineai-oql/Entity";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Types "../types/conversation";

module {
  public func _toRow(conv : Types.Conversation) : Entity.Row {
    let ownerText = conv.owner.toText();
    let msgCount = Array.size(conv.messages);
    let msgText = msgCount.toText();
    [
      ("id", #nat (conv.id)),
      ("owner", #text ownerText),
      ("title", #text (conv.title)),
      ("createdAt", #int (conv.createdAt)),
      ("updatedAt", #int (conv.updatedAt)),
      ("messages", #text msgText),
    ];
  };
};
