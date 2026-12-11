import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  type MealPreference = {
    #veg;
    #nonVeg;
  };

  type Enquiry = {
    id : Nat;
    name : Text;
    phone : Text;
    area : Text;
    mealPreference : MealPreference;
    message : ?Text;
    createdAt : Int;
  };

  type EnquiryState = {
    var nextId : Nat;
  };

  public type OldActor = {};

  public type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    enquiryState : EnquiryState;
    enquiries : Map.Map<Nat, Enquiry>;
  };

  public func migration(_ : OldActor) : NewActor {
    {
      accessControlState = AccessControl.initState();
      enquiryState = { var nextId = 0 };
      enquiries = Map.empty();
    };
  };
};
