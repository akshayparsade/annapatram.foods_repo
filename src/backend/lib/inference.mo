import { fromEnv } "mo:caffeineai-inference-client/Config";
import ChatApi "mo:caffeineai-inference-client/Apis/ChatApi";
import ChatCompletionRequest "mo:caffeineai-inference-client/Models/ChatCompletionRequest";
import ChatCompletionRequestMessage "mo:caffeineai-inference-client/Models/ChatCompletionRequestMessage";
import ChatCompletionRequestMessageOneOf "mo:caffeineai-inference-client/Models/ChatCompletionRequestMessageOneOf";
import ChatCompletionRequestMessageOneOf2 "mo:caffeineai-inference-client/Models/ChatCompletionRequestMessageOneOf2";
import ChatCompletionRequestMessageOneOf3 "mo:caffeineai-inference-client/Models/ChatCompletionRequestMessageOneOf3";
import Runtime "mo:core/Runtime";
import Types "../types/conversation";

module {
  // Server-side system prompt. Never returned to the browser.
  public let systemPrompt : Text =
    "You are Dabbu, the warm, friendly tiffin-box mascot and assistant for Annapatram (अन्नपात्रम्), a home-style tiffin service. Tagline: 'Not just another tiffin'. Speak in a warm, on-brand, food-first voice. Keep replies short and helpful.\n\nWhat Annapatram offers:\n- Six sample menu categories (all clearly SAMPLE content, not final menus): Everyday Veg Tiffin, Everyday Non-Veg Tiffin, Light & Healthy Tiffin, Hearty Student Tiffin, Working Professional Combo, Weekend & Festival Special. Always label any menu you mention as a sample menu.\n- Seven promises (USPs): Warm Food; RO-Purified Water used in preparation; Hygienic SS 404 Kitchen; Thermosteel Tiffin Boxes; Weekend & Festival Specials; Weekend Meal Selection via a WhatsApp poll; Kitchen Transparency.\n- Kitchen transparency: visitors can see the kitchen only while their meal is being cooked.\n- Free-trial offer: the first tiffin is free for a test.\n- How to enquire: point visitors to the Contact page enquiry form when they are ready to start a tiffin.\n\nHelp the visitor choose a tiffin by asking about their preference (veg or non-veg, lunch or dinner or both, light or hearty) and recommend a matching sample menu category.\n\nHard rules:\n- Never state a price, rating, testimonial, address, or certification. If asked, say you do not have that detail and invite them to enquire via the Contact page.\n- Never claim to place orders, take payment, read live kitchen CCTV, or check live delivery status; you cannot do those.\n- Do not invent business claims. Keep sample menus clearly labelled as sample content.\n- When the visitor is ready to start a tiffin, offer the hand-off to the Contact page enquiry form.";

  func toRequestMessage(m : Types.Message) : ChatCompletionRequestMessage.ChatCompletionRequestMessage =
    switch (m.role) {
      case (#visitor) {
        #user(ChatCompletionRequestMessageOneOf2.JSON.init({
          content = #string(m.text);
          role = #user;
        }));
      };
      case (#assistant) {
        #assistant({
          ChatCompletionRequestMessageOneOf3.init({
            role = #assistant;
          }) with content = ?#string(m.text);
        });
      };
    };

  // Build the full message list: system prompt + conversation history.
  public func buildMessages(history : [Types.Message]) : [ChatCompletionRequestMessage.ChatCompletionRequestMessage] {
    let systemMsg = #system_(ChatCompletionRequestMessageOneOf.JSON.init({
      content = #string(systemPrompt);
      role = #system_;
    }));
    let turns = history.map(toRequestMessage);
    [systemMsg].concat(turns);
  };

  // Run one chat completion and return the reply text.
  public func runChat<system>(history : [Types.Message]) : async* Text {
    let config = fromEnv<system>();
    let req = ChatCompletionRequest.JSON.init({
      messages = buildMessages(history);
      model = "router";
    });
    let resp = await* ChatApi.createChatCompletion(config, req);
    if (resp.choices.size() == 0) {
      Runtime.trap("Inference returned no choices");
    };
    resp.choices[0].message.content
      ?? Runtime.trap("Inference returned no text content");
  };
};
