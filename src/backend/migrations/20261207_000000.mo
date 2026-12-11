import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  type MealPreference = {
    #veg;
    #nonVeg;
  };

  type CustomerType = {
    #student;
    #workingProfessional;
    #other;
  };

  type MealSlot = {
    #lunch;
    #dinner;
    #both;
  };

  type OldEnquiry = {
    id : Nat;
    name : Text;
    phone : Text;
    area : Text;
    mealPreference : MealPreference;
    message : ?Text;
    createdAt : Int;
  };

  type NewEnquiry = {
    id : Nat;
    name : Text;
    phone : Text;
    email : Text;
    area : Text;
    customerType : CustomerType;
    mealPreference : MealPreference;
    mealSlot : MealSlot;
    message : ?Text;
    createdAt : Int;
  };

  type EnquiryState = {
    var nextId : Nat;
  };

  public type OldActor = {
    accessControlState : AccessControl.AccessControlState;
    enquiryState : EnquiryState;
    enquiries : Map.Map<Nat, OldEnquiry>;
  };

  public type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    enquiryState : EnquiryState;
    enquiries : Map.Map<Nat, NewEnquiry>;
  };

  public func migration(old : OldActor) : NewActor {
    {
      accessControlState = old.accessControlState;
      enquiryState = old.enquiryState;
      enquiries = old.enquiries.map(
        func(_, e) {
          {
            id = e.id;
            name = e.name;
            phone = e.phone;
            email = "";
            area = e.area;
            customerType = #other;
            mealPreference = e.mealPreference;
            mealSlot = #both;
            message = e.message;
            createdAt = e.createdAt;
          };
        }
      );
    };
  };
};
