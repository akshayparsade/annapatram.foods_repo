# Project Guidance

## User Preferences

- Brand name shown in Devanagari script (अन्नपात्रम्) alongside the Latin lockup Annapatram
- Tagline: Not just another tiffin
- A friendly mascot is part of the brand
- Warm, food-first, trustworthy presentation
- Premium Indian food brand feel: deep forest green primary, warm cream background, muted golden yellow highlights, white content sections
- Devanagari brand name must render in a genuine Devanagari-capable display font
- Sample menus and prices must be clearly labelled as sample content
- No invented testimonials, ratings, certifications, prices, addresses or business claims
- Creative but simple design
- Hero offer line uses the brand's muted golden accent treatment and stays legible on mobile and desktop

## Accepted Requirements

- Brand name Annapatram shown in Devanagari script
- Tagline 'Not just another tiffin'
- A suitable mascot
- USP: Warm Food
- USP: RO water used in preparation
- USP: Thermosteel Tiffin Boxes
- USP: Special Meals on Festivals and Weekends
- USP: Weekend meal selection through WhatsApp polling
- A prototype to review
- Why Annapatram section 'More Than Just a Meal'
- Seven USP cards under 'Our Promise, In Every Meal'
- Sample menu with six categories and 'Explore Menu' CTA
- Weekend WhatsApp poll mock with 'Join Our WhatsApp Community'
- Festival specials section
- Kitchen transparency section with illustrative CCTV card
- Expanded enquiry form with all brief fields and 'Get Meal Updates'
- Complete footer with brand lockup, tagline and listed links
- USP: Hygienic SS 404 Kitchen
- Remove the brand lockup block beneath the 'Home-style tiffin service' pill in the hero
- Remove the 'Regional Festival Meals' festival card
- Meet Dabbu section shows a single Dabbu photo with the same slow floating motion as the hero
- Meet Dabbu copy shortened to the 'Hey, I'm Dabbu!' assistant greeting, removing the long stainless-steel companion description
- Kitchen access copy reworded to say access is only while cooking your meal
- Hero offer line '1st free tiffin for free for test' placed before or alongside the hero headline
- Dabbu is an interactive chatbot assistant that answers questions about Annapatram and helps visitors choose a tiffin
- The site is restructured from a single page into a multi-page application
- Dabbu conversations are stored in a real backend database
- Existing brand, content, enquiry flow and owner dashboard keep working
- Floating Ask Dabbu bubble opens a compact chat popover in place on every page
- Popover uses the same Dabbu assistant behavior and stored conversations
- Meet Dabbu page keeps its existing full chat panel

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- OQL auto-derivation needs a top-level <Type>Value.mo with _toRow for each variant field such as MealPreference, CustomerType and MealSlot.
- Bricolage Grotesque and Figtree have no Devanagari glyphs; the .devnagari-display utility must prefer real system Devanagari faces or अन्नपात्रम् falls back to tofu.
- A prefers-reduced-motion media query in index.css disabling the animate-* utilities is the minimal motion opt-out without touching component markup.
- WhatsApp links use a single configurable placeholder constant with no phone number; contact details stay clearly marked placeholders until supplied.
- The hero no longer renders the BrandMark lockup; BrandMark remains in the header and footer only.
- MascotBand renders a single DABBU object with animate-float-soft, matching the hero mascot's motion.
- The festival FESTIVALS array now holds three cards; the Regional Festival Meals entry was removed.
- The hero offer line is a static accent pill placed between the tagline and the h1 in Hero.tsx, with data-ocid hero.offer_line; no state or handler is needed for it.
- The hero offer line pill was removed from Hero.tsx; the free tiffin offer line now lives in EnquirySection.tsx as an accent pill with data-ocid enquiry.offer_line.
- The Start your tiffin section and its enquiry form live in src/frontend/src/components/EnquirySection.tsx, not EnquiryForm.tsx.
- MascotBand.tsx shows the Hey, I'm Dabbu! greeting behind the thali and the Warm & ready copy, matching the hero treatment.
- FestivalSpecials.tsx is a new component rendered by HomePage.tsx in place of FestivalSection; it uses whitespace-nowrap plus clamp() so the heading stays on one line and grid-cols-3 for the three specials.
- The hero pill reads Home-style tiffin service - Nagpur.
- The site is now multi-page: Home, Our Menu, Our Promises, Weekend, Festivals, Meet Dabbu, Kitchen, Contact and Owner each have their own URL.
- Dabbu is an AI chat assistant on the Meet Dabbu page, backed by the inference extension, with conversations persisted per visitor in the backend.
- Routing stays hash-based (#/menu, #/owner); useRoute in src/frontend/src/lib/routes.ts resolves the path to a RouteDef and App.tsx maps each RouteKey to its real page component.
- Dabbu chat lives in src/frontend/src/components/DabbuChat.tsx and calls sendMessage on the backend, which runs the model server-side via src/backend/lib/inference.mo.
- Conversations are stored per owner in src/backend/lib/conversation.mo; listAllConversations returns [] for non-admins, matching the enquiry pattern.
- The OQL conversation entity uses .ownedBy("owner").controllerOrScoped() for per-visitor scoping.
- The local test environment has no inference API key, so Dabbu's AI replies cannot be verified locally; the send call is rejected with a platform-tagged inference limit.
- Chat UI uses --gradient-chat plus .chat-bubble-assistant/.chat-bubble-visitor utilities; typing dots use animate-typing-bounce.
- AskDabbuButton.tsx now toggles a compact DabbuChatPopover in place instead of linking to #/meet-dabbu; it still returns null on the meet-dabbu and owner routes.
- DabbuChat.tsx exports DabbuChatPopover and shares useDabbuChat/ChatThread/ChatComposer with the full page panel, so signed-in conversations are identical on both surfaces.
- The popover entrance uses .animate-popover-in in index.css, disabled under prefers-reduced-motion alongside the other animate-* utilities.
- The local e2e recorder starts a signed-in flow on the Meet Dabbu page, where the floating bubble is intentionally hidden, so a flow that presses the bubble must set startPath to a page that shows it.
