import Common "../types/common";

module {
  public type MealPreference = {
    #veg;
    #nonVeg;
  };

  public type CustomerType = {
    #student;
    #workingProfessional;
    #other;
  };

  public type MealSlot = {
    #lunch;
    #dinner;
    #both;
  };

  public type Enquiry = {
    id : Nat;
    name : Text;
    phone : Text;
    email : Text;
    area : Text;
    customerType : CustomerType;
    mealPreference : MealPreference;
    mealSlot : MealSlot;
    message : ?Text;
    createdAt : Common.Timestamp;
  };
};
