import type { Conversation, Message } from "@/backend";
import { MessageRole } from "@/backend";
import { SignInButton } from "@/components/InternetIdentity";
import {
  useConversation,
  useConversations,
  useSendMessage,
  useStartConversation,
} from "@/hooks/useQueries";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  ArrowRight,
  Loader2,
  MessageCircle,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

const DABBU_AVATAR = "/assets/generated/mascot-dabbu-leaf.dim_900x900.png";

const STARTER_PROMPTS = [
  "What's on the menu this week?",
  "Help me pick a tiffin",
  "Tell me about your kitchen",
];

const WELCOME =
  "Namaste! I'm Dabbu, your Annapatram meal-time assistant. Ask me about our menus, how we cook, or let me help you pick the right tiffin.";

interface ChatTurn {
  id: string;
  role: MessageRole;
  text: string;
}

function toTurns(messages: Message[]): ChatTurn[] {
  return messages.map((m, i) => ({
    id: `${m.createdAt.toString()}-${i}`,
    role: m.role,
    text: m.text,
  }));
}

function conversationTitle(text: string): string {
  const trimmed = text.trim();
  if (trimmed === "") return "New chat with Dabbu";
  return trimmed.length > 48 ? `${trimmed.slice(0, 48)}…` : trimmed;
}

/* ------------------------------------------------------------------ */
/* Bubbles                                                             */
/* ------------------------------------------------------------------ */

function AssistantBubble({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <img
        src={DABBU_AVATAR}
        alt=""
        aria-hidden="true"
        className="mt-0.5 size-8 shrink-0 rounded-full border border-border object-cover"
      />
      <div className="chat-bubble-assistant max-w-[85%] px-4 py-2.5 text-sm leading-relaxed shadow-subtle">
        {text}
      </div>
    </div>
  );
}

function VisitorBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="chat-bubble-visitor max-w-[85%] px-4 py-2.5 text-sm leading-relaxed">
        {text}
      </div>
    </div>
  );
}

function TypingBubble() {
  return (
    <div
      className="flex items-start gap-2.5"
      data-ocid="dabbu.typing_state"
      aria-live="polite"
    >
      <img
        src={DABBU_AVATAR}
        alt=""
        aria-hidden="true"
        className="mt-0.5 size-8 shrink-0 rounded-full border border-border object-cover"
      />
      <div className="chat-bubble-assistant flex items-center gap-1.5 px-4 py-3 shadow-subtle">
        <span className="sr-only">Dabbu is typing…</span>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-typing-bounce rounded-full bg-muted-foreground"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Conversation list                                                   */
/* ------------------------------------------------------------------ */

function ConversationList({
  conversations,
  activeId,
  onSelect,
  onNew,
  disabled,
  compact = false,
}: {
  conversations: Conversation[];
  activeId: bigint | null;
  onSelect: (id: bigint) => void;
  onNew: () => void;
  disabled: boolean;
  compact?: boolean;
}) {
  return (
    <aside
      aria-label="Your conversations"
      data-ocid="dabbu.conversation_list"
      className={
        compact
          ? "flex flex-col border-b border-border bg-muted/40 px-3 py-2.5"
          : "flex flex-col rounded-2xl border border-border bg-card p-3 shadow-subtle"
      }
    >
      <div className="flex items-center justify-between gap-2 px-1 pb-2">
        <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
          Your chats
        </p>
        <button
          type="button"
          onClick={onNew}
          disabled={disabled}
          data-ocid="dabbu.new_button"
          className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:opacity-60"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          New
        </button>
      </div>

      {conversations.length === 0 ? (
        <p
          data-ocid="dabbu.conversation_empty_state"
          className="px-1 py-2 text-xs leading-relaxed text-muted-foreground"
        >
          No saved chats yet. Your conversation is saved here once you sign in.
        </p>
      ) : (
        <ul
          className={
            compact
              ? "flex max-h-24 flex-col gap-1 overflow-y-auto"
              : "flex max-h-64 flex-col gap-1 overflow-y-auto md:max-h-[26rem]"
          }
        >
          {conversations.map((c, i) => {
            const active = activeId === c.id;
            return (
              <li key={c.id.toString()}>
                <button
                  type="button"
                  onClick={() => onSelect(c.id)}
                  data-ocid={`dabbu.conversation_item.${i + 1}`}
                  aria-current={active ? "true" : undefined}
                  className={`w-full truncate rounded-xl px-3 py-2 text-left text-sm transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {c.title.trim() === "" ? "Chat with Dabbu" : c.title}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Shared chat state                                                   */
/* ------------------------------------------------------------------ */

function useDabbuChat() {
  const { identity } = useInternetIdentity();
  const signedIn = !!identity && !identity.getPrincipal().isAnonymous();

  const conversationsQuery = useConversations();
  const startConversation = useStartConversation();
  const sendMessage = useSendMessage();

  const [activeId, setActiveId] = useState<bigint | null>(null);
  const [draft, setDraft] = useState("");
  const [pendingText, setPendingText] = useState<string | null>(null);
  const [failedText, setFailedText] = useState<string | null>(null);
  // Temporary signed-out session turns, kept in memory until sign-in.
  const [tempTurns, setTempTurns] = useState<ChatTurn[]>([]);

  const activeQuery = useConversation(activeId);

  const conversations = conversationsQuery.data ?? [];
  const savedTurns = activeQuery.data ? toTurns(activeQuery.data.messages) : [];
  const turns = signedIn ? savedTurns : tempTurns;
  const isReplying = sendMessage.isPending || pendingText !== null;

  // Auto-select the most recent saved conversation on first load.
  useEffect(() => {
    if (signedIn && activeId === null && conversations.length > 0) {
      setActiveId(conversations[0].id);
    }
  }, [signedIn, activeId, conversations]);

  async function deliver(text: string) {
    setFailedText(null);
    setPendingText(text);
    try {
      let conversationId = activeId;
      if (conversationId === null) {
        const created = await startConversation.mutateAsync(
          conversationTitle(text),
        );
        conversationId = created.id;
        setActiveId(created.id);
      }
      await sendMessage.mutateAsync({ conversationId, text });
    } catch {
      setFailedText(text);
    } finally {
      setPendingText(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (text === "" || isReplying) return;
    setDraft("");
    if (!signedIn) {
      const visitorId = `temp-${Date.now()}-v`;
      setTempTurns((prev) => [
        ...prev,
        { id: visitorId, role: MessageRole.visitor, text },
      ]);
      setPendingText(text);
      // Temporary session: a warm local reply, saved for real after sign-in.
      window.setTimeout(() => {
        setTempTurns((prev) => [
          ...prev,
          {
            id: `temp-${Date.now()}-a`,
            role: MessageRole.assistant,
            text: "I'd love to help with that! Sign in with Internet Identity and I'll keep this conversation saved so we can pick it right back up.",
          },
        ]);
        setPendingText(null);
      }, 700);
      return;
    }
    void deliver(text);
  }

  function handleRetry() {
    if (failedText === null) return;
    const text = failedText;
    setFailedText(null);
    void deliver(text);
  }

  function handleNew() {
    setActiveId(null);
    setFailedText(null);
    setDraft("");
    if (!signedIn) setTempTurns([]);
  }

  return {
    signedIn,
    conversations,
    activeId,
    setActiveId,
    draft,
    setDraft,
    failedText,
    setFailedText,
    turns,
    isReplying,
    startPending: startConversation.isPending,
    handleSubmit,
    handleRetry,
    handleNew,
  };
}

type DabbuChatState = ReturnType<typeof useDabbuChat>;

/* ------------------------------------------------------------------ */
/* Thread + composer (shared by page and popover)                      */
/* ------------------------------------------------------------------ */

function ChatThread({
  state,
  threadRef,
  className,
}: {
  state: DabbuChatState;
  threadRef: React.RefObject<HTMLDivElement | null>;
  className?: string;
}) {
  const { turns, isReplying, failedText, handleRetry, setDraft } = state;
  const showWelcome = turns.length === 0 && !isReplying;

  return (
    <div
      ref={threadRef}
      data-ocid="dabbu.thread"
      aria-live="polite"
      className={`flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 md:px-6 ${className ?? ""}`}
    >
      {showWelcome && (
        <div className="flex flex-col items-start gap-3">
          <AssistantBubble text={WELCOME} />
          <div className="flex flex-wrap gap-2 pl-10">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setDraft(prompt)}
                data-ocid="dabbu.starter_button"
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-smooth hover:border-ring hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {turns.map((turn) =>
        turn.role === MessageRole.visitor ? (
          <VisitorBubble key={turn.id} text={turn.text} />
        ) : (
          <AssistantBubble key={turn.id} text={turn.text} />
        ),
      )}

      {isReplying && <TypingBubble />}

      {failedText !== null && (
        <div
          data-ocid="dabbu.error_state"
          className="flex flex-wrap items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-foreground"
        >
          <span className="min-w-0 flex-1">
            Oops — Dabbu couldn&apos;t reply just now. Let&apos;s try that
            again.
          </span>
          <button
            type="button"
            onClick={handleRetry}
            data-ocid="dabbu.retry_button"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}
    </div>
  );
}

function ChatComposer({
  state,
  inputId,
  compact = false,
}: {
  state: DabbuChatState;
  inputId: string;
  compact?: boolean;
}) {
  const { draft, setDraft, isReplying, handleSubmit } = state;
  return (
    <form
      onSubmit={handleSubmit}
      className={`border-t border-border bg-background/60 px-4 py-3 ${compact ? "" : "md:px-6"}`}
    >
      <div className="flex items-end gap-2">
        <label htmlFor={inputId} className="sr-only">
          Ask Dabbu a question
        </label>
        <textarea
          id={inputId}
          data-ocid="dabbu.input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          rows={1}
          placeholder="Ask Dabbu about menus, our kitchen, or picking a tiffin…"
          className="max-h-32 min-h-11 flex-1 resize-none rounded-xl border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-smooth focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        />
        <button
          type="submit"
          disabled={draft.trim() === "" || isReplying}
          data-ocid="dabbu.send_button"
          aria-label="Send message"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50"
        >
          {isReplying ? (
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[0.68rem] text-muted-foreground">
        <Sparkles className="size-3 shrink-0" aria-hidden="true" />
        Dabbu shares sample menus only — no prices or live kitchen status.
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Full-page chat (Meet Dabbu)                                         */
/* ------------------------------------------------------------------ */

export function DabbuChat() {
  const state = useDabbuChat();
  const threadRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view whenever the thread grows or Dabbu replies.
  useEffect(() => {
    const node = threadRef.current;
    if (!node) return;
    if (state.turns.length > 0 || state.isReplying) {
      node.scrollTop = node.scrollHeight;
    }
  }, [state.turns, state.isReplying]);

  return (
    <div className="grid gap-6 md:grid-cols-[16rem_1fr]">
      {state.signedIn ? (
        <ConversationList
          conversations={state.conversations}
          activeId={state.activeId}
          onSelect={(id) => {
            state.setActiveId(id);
            state.setFailedText(null);
          }}
          onNew={state.handleNew}
          disabled={state.startPending}
        />
      ) : (
        <aside
          aria-label="Sign in to save your chats"
          data-ocid="dabbu.signin_panel"
          className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-subtle"
        >
          <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Save your chat
          </p>
          <p className="text-sm leading-relaxed text-foreground">
            You&apos;re chatting in a temporary session. Sign in with Internet
            Identity to keep this conversation and pick it up next time.
          </p>
          <SignInButton className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:opacity-60" />
        </aside>
      )}

      <section
        aria-label="Chat with Dabbu"
        data-ocid="dabbu.chat_panel"
        className="flex min-h-[32rem] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-elevated"
      >
        <header className="flex items-center gap-3 border-b border-border bg-gradient-chat px-5 py-4 text-primary-foreground">
          <img
            src={DABBU_AVATAR}
            alt=""
            aria-hidden="true"
            className="size-10 rounded-full border border-primary-foreground/30 object-cover"
          />
          <div className="min-w-0">
            <p className="font-display text-base font-semibold leading-tight">
              Dabbu
            </p>
            <p className="flex items-center gap-1.5 text-xs text-primary-foreground/75">
              <span
                className="size-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              Your meal-time assistant
            </p>
          </div>
        </header>

        <ChatThread state={state} threadRef={threadRef} />

        <ChatComposer state={state} inputId="dabbu-input" />
      </section>

      <div className="md:col-span-2">
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-muted/40 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <MessageCircle className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-foreground">
                Ready to start your tiffin?
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Share your details on the Contact page and we&apos;ll help you
                begin.
              </p>
            </div>
          </div>
          <a
            href="#/contact"
            data-ocid="dabbu.contact_link"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Start your tiffin
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Compact popover chat (floating bubble)                              */
/* ------------------------------------------------------------------ */

export function DabbuChatPopover({ onClose }: { onClose: () => void }) {
  const state = useDabbuChat();
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = threadRef.current;
    if (!node) return;
    if (state.turns.length > 0 || state.isReplying) {
      node.scrollTop = node.scrollHeight;
    }
  }, [state.turns, state.isReplying]);

  return (
    <section
      aria-label="Chat with Dabbu"
      data-ocid="dabbu.popover"
      className="flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-elevated animate-popover-in"
    >
      <header className="flex items-center gap-3 bg-gradient-chat px-4 py-3 text-primary-foreground">
        <img
          src={DABBU_AVATAR}
          alt=""
          aria-hidden="true"
          className="size-9 rounded-full border border-primary-foreground/30 object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold leading-tight">
            Dabbu
          </p>
          <p className="flex items-center gap-1.5 text-[0.7rem] text-primary-foreground/75">
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Your meal-time assistant
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          data-ocid="dabbu.close_button"
          aria-label="Close Dabbu chat"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-primary-foreground/80 transition-smooth hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </header>

      {state.signedIn ? (
        <ConversationList
          conversations={state.conversations}
          activeId={state.activeId}
          onSelect={(id) => {
            state.setActiveId(id);
            state.setFailedText(null);
          }}
          onNew={state.handleNew}
          disabled={state.startPending}
          compact
        />
      ) : (
        <div
          data-ocid="dabbu.signin_panel"
          className="flex flex-col gap-2 border-b border-border bg-muted/40 px-4 py-2.5"
        >
          <p className="text-xs leading-relaxed text-muted-foreground">
            You&apos;re chatting in a temporary session.{" "}
            <a
              href="#/meet-dabbu"
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              Sign in on Meet Dabbu
            </a>{" "}
            to keep this conversation.
          </p>
        </div>
      )}

      <ChatThread state={state} threadRef={threadRef} className="px-3 py-4" />

      <ChatComposer state={state} inputId="dabbu-popover-input" compact />
    </section>
  );
}
