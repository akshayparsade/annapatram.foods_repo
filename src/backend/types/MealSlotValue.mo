import OQL "mo:caffeineai-oql";
import Types "../types/enquiry";

module {
  public func _toRow(self : Types.MealSlot) : OQL.Value =
    #text(
      switch (self) {
        case (#lunch) "lunch";
        case (#dinner) "dinner";
        case (#both) "both";
      }
    );
};
