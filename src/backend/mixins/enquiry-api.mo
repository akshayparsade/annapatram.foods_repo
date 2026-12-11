import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/enquiry";
import EnquiryLib "../lib/enquiry";

mixin (
  accessControlState : AccessControl.AccessControlState,
  enquiryState : EnquiryLib.EnquiryState,
  enquiries : Map.Map<Nat, Types.Enquiry>,
) {
  public shared ({ caller }) func submitEnquiry(
    name : Text,
    phone : Text,
    email : Text,
    area : Text,
    customerType : Types.CustomerType,
    mealPreference : Types.MealPreference,
    mealSlot : Types.MealSlot,
    message : ?Text,
  ) : async Types.Enquiry {
    ignore caller;
    EnquiryLib.submit(
      enquiryState,
      enquiries,
      name,
      phone,
      email,
      area,
      customerType,
      mealPreference,
      mealSlot,
      message,
    );
  };

  public query ({ caller }) func listEnquiries() : async [Types.Enquiry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return [];
    };
    EnquiryLib.listNewestFirst(enquiries);
  };

  public query ({ caller }) func countEnquiries() : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return 0;
    };
    EnquiryLib.count(enquiries);
  };
};
