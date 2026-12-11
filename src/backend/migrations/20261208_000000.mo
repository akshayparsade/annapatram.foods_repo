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

  type Enquiry = {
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

  type MessageRole = {
    #visitor;
    #assistant;
  };

  type Message = {
    role : MessageRole;
    text : Text;
    createdAt : Int;
  };

  type Conversation = {
    id : Nat;
    owner : Principal;
    title : Text;
    createdAt : Int;
    updatedAt : Int;
    messages : [Message];
  };

  type ConversationState = {
    var nextId : Nat;
  };

  public type OldActor = {
    accessControlState : AccessControl.AccessControlState;
    enquiryState : EnquiryState;
    enquiries : Map.Map<Nat, Enquiry>;
  };

  public type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    enquiryState : EnquiryState;
    enquiries : Map.Map<Nat, Enquiry>;
    conversationState : ConversationState;
    conversations : Map.Map<Nat, Conversation>;
  };

  public func migration(old : OldActor) : NewActor {
    {
      accessControlState = old.accessControlState;
      enquiryState = old.enquiryState;
      enquiries = old.enquiries;
      conversationState = { var nextId = 0 };
      conversations = Map.empty();
    };
  };
};
