/** Loose types for the headless chat core client and its emitted state. */

export interface ChatAttachment {
  id: string;
  name: string;
  url?: string;
  status: "uploading" | "uploaded" | "failed";
  progress?: number;
  failureText?: string;
}

export interface ChatMessage {
  id: string;
  body: string;
  direction: "inbound" | "outbound" | "system";
  status?: "pending" | "sent" | "failed";
  dateAdded?: string;
  attachments?: string[];
}

export interface ContactField {
  value: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  dataType?: "TEXTAREA" | "PHONE" | "EMAIL" | string;
}

export interface ChatConfig {
  contactForm?: {
    enabled?: boolean;
    fields?: ContactField[];
  };
  compliance?: {
    consentText?: string;
    showConsentCheckbox?: boolean;
    defaultConsentCheck?: boolean;
    consentRequired?: boolean;
  };
  liveChat?: {
    feedbackMessage?: string;
    feedbackNote?: string;
    attachments?: {
      enabled?: boolean;
      maxFiles?: number;
      maxFileSizeBytes?: number;
      acceptedTypes?: string[];
    };
  };
  theme?: unknown;
}

export interface ChatError {
  message?: string;
  field?: string;
  code?: string;
}

export interface ChatState {
  config?: ChatConfig;
  messages?: ChatMessage[];
  awaitingChatTypeSelection?: boolean;
  activeChatType?: "liveChat" | "emailChat" | null;
  showContactForm?: boolean;
  contactFormSubmitted?: boolean;
  feedbackRequested?: boolean;
  feedbackSubmitted?: boolean;
  ended?: boolean;
  endedReason?: string;
  requestState?: "idle" | "in_progress" | "completed" | string;
  error?: ChatError | null;
  canSend?: boolean;
  sendBlockedUntil?: number | null;
  captchaRequired?: boolean;
  captchaStatusMessage?: string;
  rateLimited?: boolean;
  connection?: "idle" | "connecting" | "connected" | "reconnecting" | "offline";
  agentTyping?: boolean;
  unreadCount?: number;
  hasMoreHistory?: boolean;
  historyLoading?: boolean;
  attachments?: ChatAttachment[];
  detectedCountry?: string | null;
  detectedCountryResolved?: boolean;
}

export interface ChatClient {
  subscribe(cb: (state: ChatState) => void): () => void;
  setPanelOpen(open: boolean): void;
  open(): Promise<void>;
  close(): void;
  setCaptchaAnchor(el: HTMLElement): void;
  sendMessage(payload: { text: string; attachments?: string[] }): Promise<void>;
  setActiveChatType(type: "liveChat" | "emailChat" | null): void;
  submitContactForm(payload: Record<string, unknown> & { consentGiven: boolean }): Promise<void>;
  sendFeedback(rating: "positive" | "negative"): Promise<void>;
  restartConversation(): Promise<void>;
  loadOlderMessages(): Promise<void>;
  uploadAttachment(file: File): Promise<void>;
  removeAttachment(id: string): void;
  reset(): void;
}
