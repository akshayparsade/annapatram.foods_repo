import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Types "../types/enquiry";

module {
  public type EnquiryState = {
    var nextId : Nat;
  };

  public func submit(
    state : EnquiryState,
    enquiries : Map.Map<Nat, Types.Enquiry>,
    name : Text,
    phone : Text,
    email : Text,
    area : Text,
    customerType : Types.CustomerType,
    mealPreference : Types.MealPreference,
    mealSlot : Types.MealSlot,
    message : ?Text,
  ) : Types.Enquiry {
    let id = state.nextId;
    state.nextId := id + 1;
    let enquiry : Types.Enquiry = {
      id;
      name;
      phone;
      email;
      area;
      customerType;
      mealPreference;
      mealSlot;
      message;
      createdAt = Time.now();
    };
    enquiries.add(id, enquiry);
    enquiry;
  };

  public func listNewestFirst(enquiries : Map.Map<Nat, Types.Enquiry>) : [Types.Enquiry] {
    let all = enquiries.values().toArray();
    all.sort(func(a, b) = Nat.compare(b.id, a.id));
  };

  public func count(enquiries : Map.Map<Nat, Types.Enquiry>) : Nat {
    enquiries.size();
  };
};
