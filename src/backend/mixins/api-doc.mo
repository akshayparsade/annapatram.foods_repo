mixin () {
  public query func getApiDoc() : async Text {
    "# Annapatram Backend API\n" #
    "\n" #
    "This canister backs the Annapatram tiffin-service prototype. Visitors submit enquiries about the service and chat with Dabbu, the brand's assistant; the signed-in administrator reads enquiries and all conversations. There is no ordering, payment, subscription, or account system.\n" #
    "\n" #
    "## Methods\n" #
    "\n" #
    "### `submitEnquiry(name, phone, email, area, customerType, mealPreference, mealSlot, message) : async Enquiry`\n" #
    "\n" #
    "Open to any caller, including anonymous visitors. Records a new enquiry and returns the stored record.\n" #
    "\n" #
    "- `name`, `phone`, `email`, `area`: free-text contact and delivery-area details.\n" #
    "- `customerType`: variant `{ #student; #workingProfessional; #other }`.\n" #
    "- `mealPreference`: variant `{ #veg; #nonVeg }`.\n" #
    "- `mealSlot`: variant `{ #lunch; #dinner; #both }`.\n" #
    "- `message`: optional free text (`null` when omitted).\n" #
    "- Returns `Enquiry` with a server-assigned `id` and `createdAt`.\n" #
    "\n" #
    "Each call creates a new record; calling twice creates two enquiries. There is no idempotency key, so a retried submission after a timeout may duplicate. The call is an update (not a query) and persists.\n" #
    "\n" #
    "### `listEnquiries() : async [Enquiry]`\n" #
    "\n" #
    "Administrator only. Returns all enquiries newest first (descending `id`). A non-admin or anonymous caller receives an empty array rather than an error.\n" #
    "\n" #
    "### `countEnquiries() : async Nat`\n" #
    "\n" #
    "Administrator only. Returns the number of stored enquiries. A non-admin or anonymous caller receives `0`.\n" #
    "\n" #
    "### `startConversation(title) : async Conversation`\n" #
    "\n" #
    "Creates a new conversation owned by the caller and returns it. Any caller may start one; the conversation is scoped to the caller's principal.\n" #
    "\n" #
    "### `listConversations() : async [Conversation]`\n" #
    "\n" #
    "Returns the caller's own conversations, newest first. Anonymous callers get an empty array.\n" #
    "\n" #
    "### `getConversation(id) : async ?Conversation`\n" #
    "\n" #
    "Returns the conversation with `id` if the caller owns it, otherwise `null`.\n" #
    "\n" #
    "### `sendMessage(id, text) : async Text`\n" #
    "\n" #
    "Owner only. Persists the visitor's message, calls the model server-side with a fixed system prompt plus the conversation history, persists Dabbu's reply, and returns the reply text. Traps with `Conversation not found` for an unknown id and `Not authorized to modify this conversation` for a non-owner. This is an update call that performs an HTTPS outcall, so it takes seconds; a retried call after a timeout may append the visitor message twice.\n" #
    "\n" #
    "### `appendVisitorMessage(id, text) : async Conversation` / `appendAssistantReply(id, text) : async Conversation`\n" #
    "\n" #
    "Owner only. Append a message of the given role and return the updated conversation. Same ownership traps as `sendMessage`.\n" #
    "\n" #
    "### `listAllConversations() : async [Conversation]`\n" #
    "\n" #
    "Administrator only. Returns every conversation newest first. A non-admin or anonymous caller receives an empty array.\n" #
    "\n" #
    "## Types\n" #
    "\n" #
    "`Enquiry = { id : Nat; name : Text; phone : Text; email : Text; area : Text; customerType : CustomerType; mealPreference : MealPreference; mealSlot : MealSlot; message : ?Text; createdAt : Int }`\n" #
    "\n" #
    "`Conversation = { id : Nat; owner : Principal; title : Text; createdAt : Int; updatedAt : Int; messages : [Message] }`\n" #
    "\n" #
    "`Message = { role : { #visitor; #assistant }; text : Text; createdAt : Int }`\n" #
    "\n" #
    "- `id`: monotonically increasing `Nat`, assigned on creation.\n" #
    "- `createdAt` / `updatedAt`: nanoseconds since the Unix epoch as a signed `Int` (IC `Time.now()`). Divide by 1_000_000 for milliseconds.\n" #
    "- `message`: `null` when the visitor left it blank.\n" #
    "\n" #
    "## Authentication and authorization\n" #
    "\n" #
    "Sign-in uses Internet Identity. The app's frontend pins an Internet Identity derivation origin, published at `/.well-known/ii-derivation-origin` when available; an agent already holding the user's Internet Identity authorization derives the correct per-app principal against that origin (for example `icp identity link web <name> --app <host>`). Such a delegation acts with the user's full authority in this app until it expires.\n" #
    "\n" #
    "Registration is required before role-guarded calls. A direct API caller registers by calling `_initialize_access_control` once as a signed-in (non-anonymous) caller. The first principal to initialize becomes the administrator; every later principal becomes a regular user. A caller can be unregistered even when it belongs to the app's owner: registration happens only when a caller signs in through the app's own frontend, and a principal derived against a different origin is a different principal than the one the frontend registered.\n" #
    "\n" #
    "Role-guarded queries (`listEnquiries`, `countEnquiries`, `listAllConversations`) do not trap for unregistered or anonymous callers; they return an empty result (`[]` or `0`). `getCallerUserRole` traps with `User is not registered` for a signed-in but unregistered caller, and returns `#guest` for anonymous callers.\n" #
    "\n" #
    "## OQL\n" #
    "\n" #
    "`schema()` and `execute()` expose two tables. `enquiry` is controller-only: only the platform controller reads it. `conversation` is controller-or-scoped: the controller reads all rows, and a signed-in caller reads only conversations they own.\n" #
    "\n" #
    "## Errors and limits\n" #
    "\n" #
    "- `submitEnquiry` does not validate input; empty strings are stored as given.\n" #
    "- No pagination: list methods return every matching record.\n" #
    "- `sendMessage` traps if the inference service is unavailable; the frontend should offer a retry.\n" #
    "- Traps surface as opaque rejects; the guarded queries above avoid them by returning empty results."
  };
};
