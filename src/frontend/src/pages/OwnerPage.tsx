import {
  type Conversation,
  CustomerType,
  type Enquiry,
  MealPreference,
  MealSlot,
  type Message,
  MessageRole,
} from "@/backend";
import { RequireSignIn, SignInButton } from "@/components/InternetIdentity";
import {
  timestampToDate,
  useAllConversations,
  useEnquiries,
  useIsCallerAdmin,
} from "@/hooks/useQueries";
import {
  ArrowLeft,
  Inbox,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  ShieldAlert,
} from "lucide-react";

const CUSTOMER_LABEL: Record<CustomerType, string> = {
  [CustomerType.student]: "Student",
  [CustomerType.workingProfessional]: "Working professional",
  [CustomerType.other]: "Other",
};

const SLOT_LABEL: Record<MealSlot, string> = {
  [MealSlot.lunch]: "Lunch",
  [MealSlot.dinner]: "Dinner",
  [MealSlot.both]: "Lunch & dinner",
};

function formatDate(ts: bigint): string {
  const date = timestampToDate(ts);
  if (!date) return "—";
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function EnquiryMeta({ enq }: { enq: Enquiry }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <span className="rounded-full bg-accent/15 px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-wide text-accent-foreground">
        {enq.mealPreference === MealPreference.veg ? "Veg" : "Non-veg"}
      </span>
      <span className="rounded-full bg-secondary px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-wide text-secondary-foreground">
        {SLOT_LABEL[enq.mealSlot]}
      </span>
      <span className="rounded-full bg-muted px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-wide text-muted-foreground">
        {CUSTOMER_LABEL[enq.customerType]}
      </span>
    </div>
  );
}

function EnquiryList() {
  const { data, isLoading, isError, refetch } = useEnquiries();

  if (isLoading) {
    return (
      <div
        data-ocid="owner.loading_state"
        className="flex items-center gap-2 text-muted-foreground"
      >
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        Loading enquiries…
      </div>
    );
  }

  if (isError) {
    return (
      <div
        data-ocid="owner.error_state"
        className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive"
      >
        Couldn&apos;t load enquiries.{" "}
        <button
          type="button"
          onClick={() => void refetch()}
          data-ocid="owner.retry_button"
          className="font-semibold underline underline-offset-2"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div
        data-ocid="owner.empty_state"
        className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card p-12 text-center"
      >
        <Inbox className="size-8 text-muted-foreground" aria-hidden="true" />
        <p className="font-display text-lg font-semibold text-foreground">
          No enquiries yet
        </p>
        <p className="max-w-sm text-sm text-muted-foreground">
          New enquiries from the website will appear here, newest first.
        </p>
      </div>
    );
  }

  return (
    <ul data-ocid="owner.list" className="space-y-3">
      {data.map((enq, i) => (
        <li
          key={enq.id.toString()}
          data-ocid={`owner.item.${i + 1}`}
          className="rounded-2xl border border-border bg-card p-5 shadow-subtle"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-foreground">
                {enq.name}
              </p>
              <p className="text-sm text-muted-foreground">{enq.area}</p>
            </div>
            <span className="text-xs text-muted-foreground">
              {formatDate(enq.createdAt)}
            </span>
          </div>
          <EnquiryMeta enq={enq} />
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            <a
              href={`tel:${enq.phone}`}
              className="inline-flex items-center gap-1.5 text-primary transition-smooth hover:underline"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {enq.phone}
            </a>
            <a
              href={`mailto:${enq.email}`}
              className="inline-flex min-w-0 items-center gap-1.5 text-primary transition-smooth hover:underline"
            >
              <Mail className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{enq.email}</span>
            </a>
          </div>
          {enq.message && (
            <p className="mt-3 rounded-xl bg-muted/60 p-3 text-sm text-foreground">
              {enq.message}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isVisitor = message.role === MessageRole.visitor;
  return (
    <div className={`flex ${isVisitor ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] px-3.5 py-2 text-sm ${
          isVisitor ? "chat-bubble-visitor" : "chat-bubble-assistant"
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.text}</p>
        <p
          className={`mt-1 font-mono text-[0.6rem] uppercase tracking-wide ${
            isVisitor ? "text-primary-foreground/70" : "text-muted-foreground"
          }`}
        >
          {isVisitor ? "Visitor" : "Dabbu"} · {formatDate(message.createdAt)}
        </p>
      </div>
    </div>
  );
}

function ConversationCard({
  conversation,
  index,
}: {
  conversation: Conversation;
  index: number;
}) {
  return (
    <li
      data-ocid={`owner.conversation.${index + 1}`}
      className="rounded-2xl border border-border bg-card p-5 shadow-subtle"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="min-w-0 font-display text-base font-semibold text-foreground">
          {conversation.title || "Untitled conversation"}
        </p>
        <span className="text-xs text-muted-foreground">
          Updated {formatDate(conversation.updatedAt)}
        </span>
      </div>
      <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-wide text-muted-foreground">
        {conversation.messages.length}{" "}
        {conversation.messages.length === 1 ? "message" : "messages"}
      </p>
      {conversation.messages.length > 0 ? (
        <div className="mt-3 space-y-2">
          {conversation.messages.map((message, i) => (
            <MessageBubble
              key={`${message.createdAt}-${i}`}
              message={message}
            />
          ))}
        </div>
      ) : (
        <p className="mt-3 rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground">
          No messages in this conversation yet.
        </p>
      )}
    </li>
  );
}

function ConversationList() {
  const { data, isLoading, isError, refetch } = useAllConversations();

  if (isLoading) {
    return (
      <div
        data-ocid="owner.conversations_loading_state"
        className="flex items-center gap-2 text-muted-foreground"
      >
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        Loading conversations…
      </div>
    );
  }

  if (isError) {
    return (
      <div
        data-ocid="owner.conversations_error_state"
        className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive"
      >
        Couldn&apos;t load conversations.{" "}
        <button
          type="button"
          onClick={() => void refetch()}
          data-ocid="owner.conversations_retry_button"
          className="font-semibold underline underline-offset-2"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div
        data-ocid="owner.conversations_empty_state"
        className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card p-10 text-center"
      >
        <MessageSquare
          className="size-8 text-muted-foreground"
          aria-hidden="true"
        />
        <p className="font-display text-lg font-semibold text-foreground">
          No conversations yet
        </p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Chats visitors have with Dabbu will appear here, most recently active
          first.
        </p>
      </div>
    );
  }

  return (
    <ul data-ocid="owner.conversations_list" className="space-y-3">
      {data.map((conversation, i) => (
        <ConversationCard
          key={conversation.id.toString()}
          conversation={conversation}
          index={i}
        />
      ))}
    </ul>
  );
}

function OwnerGate() {
  const { data: isAdmin, isLoading } = useIsCallerAdmin();

  if (isLoading) {
    return (
      <div
        data-ocid="owner.admin_loading_state"
        className="flex items-center gap-2 text-muted-foreground"
      >
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        Checking access…
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div
        data-ocid="owner.not_authorized_state"
        className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-8 shadow-subtle"
      >
        <ShieldAlert className="size-7 text-accent" aria-hidden="true" />
        <p className="font-display text-lg font-semibold text-foreground">
          This account isn&apos;t an owner
        </p>
        <p className="max-w-md text-sm text-muted-foreground">
          You&apos;re signed in, but this principal doesn&apos;t have access to
          enquiries. Sign in with the owner&apos;s Internet Identity to view
          them.
        </p>
        <SignInButton className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <section data-ocid="owner.enquiries_section" className="min-w-0">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Enquiries
        </h2>
        <p className="mb-4 mt-1 text-sm text-muted-foreground">Newest first.</p>
        <EnquiryList />
      </section>
      <section data-ocid="owner.conversations_section" className="min-w-0">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Dabbu conversations
        </h2>
        <p className="mb-4 mt-1 text-sm text-muted-foreground">
          Read-only — most recently active first.
        </p>
        <ConversationList />
      </section>
    </div>
  );
}

export function OwnerPage() {
  return (
    <div
      data-ocid="owner.page"
      className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24"
    >
      <a
        href="#/"
        data-ocid="owner.back_link"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-smooth hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to site
      </a>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        Owner dashboard
      </h1>
      <p className="mt-2 text-muted-foreground">
        Enquiries and saved Dabbu conversations — sign in to view.
      </p>

      <div className="mt-8">
        <RequireSignIn
          fallback={
            <div
              data-ocid="owner.signin_prompt"
              className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-8 shadow-subtle"
            >
              <p className="text-sm text-muted-foreground">
                This area is for the Annapatram team. Sign in with Internet
                Identity to view submitted enquiries and Dabbu conversations.
              </p>
              <SignInButton className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
            </div>
          }
        >
          <OwnerGate />
        </RequireSignIn>
      </div>
    </div>
  );
}
