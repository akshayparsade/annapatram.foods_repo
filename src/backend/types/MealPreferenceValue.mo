import OQL "mo:caffeineai-oql";
import Types "../types/enquiry";

module {
  public func _toRow(self : Types.MealPreference) : OQL.Value =
    #text(switch (self) { case (#veg) "veg"; case (#nonVeg) "nonVeg" });
};
