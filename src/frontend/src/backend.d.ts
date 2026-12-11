import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Cell {
    value: Value;
    name: string;
}
export interface Conversation {
    id: bigint;
    title: string;
    messages: Array<Message>;
    owner: Principal;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}
export interface Enquiry {
    id: bigint;
    customerType: CustomerType;
    mealPreference: MealPreference;
    area: string;
    name: string;
    createdAt: Timestamp;
    email: string;
    message?: string;
    phone: string;
    mealSlot: MealSlot;
}
export type Error_ = {
    __kind__: "FrontendOriginsNotConfigured";
    FrontendOriginsNotConfigured: null;
} | {
    __kind__: "MixedSsoSources";
    MixedSsoSources: {
        otherKeys: Array<string>;
        ssoKeys: Array<string>;
    };
} | {
    __kind__: "Stale";
    Stale: {
        ageNs: bigint;
    };
} | {
    __kind__: "MalformedCandid";
    MalformedCandid: null;
} | {
    __kind__: "AmbiguousAttribute";
    AmbiguousAttribute: {
        field: string;
        sources: Array<string>;
    };
} | {
    __kind__: "NoAttributes";
    NoAttributes: null;
} | {
    __kind__: "UnknownNonce";
    UnknownNonce: null;
} | {
    __kind__: "UntrustedSsoSource";
    UntrustedSsoSource: {
        domain: string;
    };
} | {
    __kind__: "MissingField";
    MissingField: string;
} | {
    __kind__: "FrontendOriginMismatch";
    FrontendOriginMismatch: {
        got: string;
        expected: Array<string>;
    };
};
export interface Message {
    createdAt: Timestamp;
    role: MessageRole;
    text: string;
}
export interface Result {
    hasMore: boolean;
    rows: Array<Array<Cell>>;
}
export type Result__1 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: Error_;
};
export type Timestamp = bigint;
export type Value = {
    __kind__: "int";
    int: bigint;
} | {
    __kind__: "nat";
    nat: bigint;
} | {
    __kind__: "float";
    float: number;
} | {
    __kind__: "bool";
    bool: boolean;
} | {
    __kind__: "null";
    null: null;
} | {
    __kind__: "text";
    text: string;
};
export enum CustomerType {
    workingProfessional = "workingProfessional",
    other = "other",
    student = "student"
}
export enum MealPreference {
    veg = "veg",
    nonVeg = "nonVeg"
}
export enum MealSlot {
    both = "both",
    lunch = "lunch",
    dinner = "dinner"
}
export enum MessageRole {
    visitor = "visitor",
    assistant = "assistant"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    appendAssistantReply(id: bigint, text: string): Promise<Conversation>;
    appendVisitorMessage(id: bigint, text: string): Promise<Conversation>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    countEnquiries(): Promise<bigint>;
    execute(qJson: string): Promise<Result>;
    getApiDoc(): Promise<string>;
    getCallerUserRole(): Promise<UserRole>;
    getConversation(id: bigint): Promise<Conversation | null>;
    isCallerAdmin(): Promise<boolean>;
    listAllConversations(): Promise<Array<Conversation>>;
    listConversations(): Promise<Array<Conversation>>;
    listEnquiries(): Promise<Array<Enquiry>>;
    schema(): Promise<string>;
    sendMessage(id: bigint, text: string): Promise<string>;
    startConversation(title: string): Promise<Conversation>;
    submitEnquiry(name: string, phone: string, email: string, area: string, customerType: CustomerType, mealPreference: MealPreference, mealSlot: MealSlot, message: string | null): Promise<Enquiry>;
}
