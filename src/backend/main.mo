import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Expose "mo:caffeineai-oql/Expose";
import MapEntity "mo:caffeineai-oql/MapEntity";
import Entity "mo:caffeineai-oql/Entity";
import RecordValue "mo:caffeineai-oql/RecordValue";
import NatValue "mo:caffeineai-oql/NatValue";
import TextValue "mo:caffeineai-oql/TextValue";
import IntValue "mo:caffeineai-oql/IntValue";
import PrincipalValue "mo:caffeineai-oql/PrincipalValue";
import MealPreferenceValue "types/MealPreferenceValue";
import CustomerTypeValue "types/CustomerTypeValue";
import MealSlotValue "types/MealSlotValue";
import ConversationStatusValue "types/ConversationStatusValue";
import ConversationValue "types/ConversationValue";
import Types "types/enquiry";
import ConversationTypes "types/conversation";
import EnquiryLib "lib/enquiry";
import EnquiryApi "mixins/enquiry-api";
import ConversationApi "mixins/conversation-api";
import ApiDocMixin "mixins/api-doc";

actor {
  let accessControlState : AccessControl.AccessControlState;
  include MixinAuthorization(accessControlState, null);

  let enquiryState : EnquiryLib.EnquiryState;
  let enquiries : Map.Map<Nat, Types.Enquiry>;

  include EnquiryApi(accessControlState, enquiryState, enquiries);

  let conversationState : { var nextId : Nat };
  let conversations : Map.Map<Nat, ConversationTypes.Conversation>;

  include ConversationApi(accessControlState, conversationState, conversations);

  include Expose({
    entities = [
      enquiries.toEntity("enquiry", "Enquiry", "id")
        .sample({
          id = 0;
          name = "";
          phone = "";
          email = "";
          area = "";
          customerType = #student;
          mealPreference = #veg;
          mealSlot = #both;
          message = ?"";
          createdAt = 0;
        })
        .controllerOnly()
        .build(),
      conversations.toEntity("conversation", "Conversation", "id")
        .sample({
          id = 0;
          owner = Principal.fromText("aaaaa-aa");
          title = "";
          createdAt = 0;
          updatedAt = 0;
          messages = [];
        })
        .ownedBy("owner")
        .controllerOrScoped()
        .build(),
    ];
  });

  include ApiDocMixin();
};
