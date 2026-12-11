import OQL "mo:caffeineai-oql";
import Types "../types/conversation";

module {
  public func _toRow(self : Types.MessageRole) : OQL.Value =
    #text(switch (self) { case (#visitor) "visitor"; case (#assistant) "assistant" });
};
