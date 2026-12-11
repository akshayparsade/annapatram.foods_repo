import { createActor } from "@/backend";
import type {
  Conversation,
  CustomerType,
  Enquiry,
  MealPreference,
  MealSlot,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  area: string;
  customerType: CustomerType;
  mealPreference: MealPreference;
  mealSlot: MealSlot;
  message: string;
}

export function useEnquiries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["enquiries"],
    queryFn: async (): Promise<Enquiry[]> => {
      if (!actor) return [];
      const rows = await actor.listEnquiries();
      return [...rows].sort((a, b) => Number(b.createdAt - a.createdAt));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["isCallerAdmin"],
    queryFn: async (): Promise<boolean> => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEnquiryCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["enquiries", "count"],
    queryFn: async (): Promise<bigint> => {
      if (!actor) return 0n;
      return actor.countEnquiries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitEnquiry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: EnquiryInput): Promise<Enquiry> => {
      if (!actor) throw new Error("Backend is not ready");
      const message = input.message.trim() === "" ? null : input.message.trim();
      return actor.submitEnquiry(
        input.name.trim(),
        input.phone.trim(),
        input.email.trim(),
        input.area.trim(),
        input.customerType,
        input.mealPreference,
        input.mealSlot,
        message,
      );
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["enquiries"] });
    },
  });
}

/* ------------------------------------------------------------------ */
/* Dabbu conversations                                                 */
/* ------------------------------------------------------------------ */

const CONVERSATIONS_KEY = ["conversations"] as const;

function sortByUpdated(rows: Conversation[]): Conversation[] {
  return [...rows].sort((a, b) => Number(b.updatedAt - a.updatedAt));
}

/** The signed-in visitor's own conversations, most recently active first. */
export function useConversations() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [...CONVERSATIONS_KEY, "mine"],
    queryFn: async (): Promise<Conversation[]> => {
      if (!actor) return [];
      return sortByUpdated(await actor.listConversations());
    },
    enabled: !!actor && !isFetching,
  });
}

/** A single conversation by id. */
export function useConversation(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [...CONVERSATIONS_KEY, "detail", id?.toString() ?? "none"],
    queryFn: async (): Promise<Conversation | null> => {
      if (!actor || id === null) return null;
      return actor.getConversation(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

/** Every conversation across all visitors — owner dashboard only. */
export function useAllConversations() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [...CONVERSATIONS_KEY, "all"],
    queryFn: async (): Promise<Conversation[]> => {
      if (!actor) return [];
      return sortByUpdated(await actor.listAllConversations());
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStartConversation() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (title: string): Promise<Conversation> => {
      if (!actor) throw new Error("Backend is not ready");
      return actor.startConversation(title.trim());
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
    },
  });
}

export interface SendMessageInput {
  conversationId: bigint;
  text: string;
}

/**
 * Send a visitor message to Dabbu. The backend persists the visitor turn,
 * generates Dabbu's reply and returns the reply text.
 */
export function useSendMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ conversationId, text }: SendMessageInput) => {
      if (!actor) throw new Error("Backend is not ready");
      const reply = await actor.sendMessage(conversationId, text.trim());
      return { reply };
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
    },
  });
}

export function timestampToDate(timestamp: bigint): Date | null {
  const date = new Date(Number(timestamp / 1_000_000n));
  return Number.isNaN(date.getTime()) ? null : date;
}
