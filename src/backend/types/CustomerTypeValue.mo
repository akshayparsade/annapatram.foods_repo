import OQL "mo:caffeineai-oql";
import Types "../types/enquiry";

module {
  public func _toRow(self : Types.CustomerType) : OQL.Value =
    #text(
      switch (self) {
        case (#student) "student";
        case (#workingProfessional) "workingProfessional";
        case (#other) "other";
      }
    );
};
