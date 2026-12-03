import { useEffect, useRef, useState } from "react";
import { MessageSquare, X, ThumbsUp, ThumbsDown, RefreshCw } from "lucide-react";
import { chatWidgetConfig, loadChatCore } from "@/lib/chat-widget-config";
import { chatCopy } from "@/lib/chat-widget-copy";
import type { ChatClient, ChatState } from "./types";
import { MessageList } from "./MessageList";
import { Composer, AttachmentChips } from "./Composer";
import { ContactForm } from "./ContactForm";

const initialState: ChatState = {};

export function ChatWidget() {
  const [client, setClient] = useState<ChatClient | null>(null);
  const [state, setState] = useState<ChatState>(initialState);
  const [isOpen, setIsOpen] = useState(false);
  const [openIntent, setOpenIntent] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(true);

  // Create one client per page mount; subscribe to state.
  useEffect(() => {
    mountedRef.current = true;
    let unsub: (() => void) | undefined;
    let localClient: ChatClient | null = null;

    (async () => {
      const mod = await loadChatCore(chatWidgetConfig.coreUrl);
      const createChatClient = mod.createChatClient as (opts: Record<string, string>) => ChatClient;
      localClient = createChatClient({
        locationId: chatWidgetConfig.locationId,
        widgetId: chatWidgetConfig.chatWidgetId,
        marketplaceUrl: chatWidgetConfig.marketplaceUrl,
        source: chatWidgetConfig.source,
      });
      if (!mountedRef.current) {
        localClient.close();
        return;
      }
      setClient(localClient);
      unsub = localClient.subscribe((s) => {
        if (mountedRef.current) setState(s);
      });
    })();

    return () => {
      mountedRef.current = false;
      unsub?.();
      localClient?.close();
    };
  }, []);

  // Set the captcha anchor once the panel is mounted.
  useEffect(() => {
    if (isOpen && client && panelRef.current) {
      client.setCaptchaAnchor(panelRef.current);
    }
  }, [isOpen, client]);

  // Run open() once we have a client and open intent.
  useEffect(() => {
    if (openIntent && isOpen && client) {
      setOpenIntent(false);
      void client.open().catch(() => {
        /* error surfaced via state.error */
      });
    }
  }, [openIntent, isOpen, client]);

  const openPanel = () => {
    setIsOpen(true);
    setOpenIntent(true);
    if (client) client.setPanelOpen(true);
  };
  const closePanel = () => {
    setIsOpen(false);
    client?.setPanelOpen(false);
  };

  const prefetch = () => {
    void loadChatCore(chatWidgetConfig.coreUrl);
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          aria-label={chatCopy.launcherLabel}
          onClick={openPanel}
          onMouseEnter={prefetch}
          className="rac-chat-launcher"
        >
          <MessageSquare size={22} />
          {!!state.unreadCount && state.unreadCount > 0 && (
            <span className="rac-chat-launcher-badge">{state.unreadCount}</span>
          )}
        </button>
      )}

      {isOpen && (
        <div className="rac-chat-panel" ref={panelRef}>
          <Header onClose={closePanel} />
          <Body state={state} client={client} />
        </div>
      )}
    </>
  );
}

function Header({ onClose }: { onClose: () => void }) {
  return (
    <div className="rac-chat-header">
      <div className="rac-chat-avatar">RA</div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm leading-tight">{chatCopy.heading}</div>
        <div className="text-xs opacity-80 truncate">{chatCopy.subHeading}</div>
      </div>
      <button
        type="button"
        aria-label={chatCopy.closeLabel}
        onClick={onClose}
        className="opacity-80 hover:opacity-100"
      >
        <X size={18} />
      </button>
    </div>
  );
}

function Body({ state, client }: { state: ChatState; client: ChatClient | null }) {
  // 1. No config yet: check error first, else loading.
  if (!state.config) {
    if (state.error) {
      return (
        <div className="rac-card text-center">
          <p className="text-sm text-destructive mb-3">
            {state.error.message ?? "Something went wrong."}
          </p>
          <button
            type="button"
            onClick={() => void client?.open()}
            className="rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm"
          >
            {chatCopy.retryLabel}
          </button>
        </div>
      );
    }
    return (
      <div className="rac-card text-center text-sm text-muted-foreground">
        {chatCopy.loadingLabel}
      </div>
    );
  }

  // 2. Awaiting chat type selection.
  if (state.awaitingChatTypeSelection) {
    return (
      <div className="rac-card flex flex-col gap-3">
        <h3 className="font-semibold text-sm">How would you like to chat?</h3>
        <button
          type="button"
          onClick={() => client?.setActiveChatType("liveChat")}
          className="rounded-md bg-primary text-primary-foreground py-2 text-sm font-medium"
        >
          Live Chat
        </button>
        <button
          type="button"
          onClick={() => client?.setActiveChatType("emailChat")}
          className="rounded-md border border-border bg-background py-2 text-sm font-medium"
        >
          SMS / Email
        </button>
      </div>
    );
  }

  // 3. Email chat: form then thank-you, no transcript.
  if (state.activeChatType === "emailChat") {
    if (state.contactFormSubmitted) {
      return (
        <div className="rac-card text-center">
          <h3 className="font-semibold text-sm mb-1">{chatCopy.thankYouTitle}</h3>
          <p className="text-sm text-muted-foreground">{chatCopy.thankYouBody}</p>
        </div>
      );
    }
    return (
      <ContactForm state={state} client={client} onBack={() => client?.setActiveChatType(null)} />
    );
  }

  // 4. Live chat: always keep the transcript, then one card.
  if (state.activeChatType === "liveChat") {
    const showQuickReplies = (state.messages ?? []).length === 0 && !state.showContactForm;
    const cardPending =
      state.showContactForm || state.feedbackRequested || state.feedbackSubmitted || state.ended;

    return (
      <>
        <MessageList state={state} client={client} />
        {showQuickReplies && <QuickReplies client={client} />}
        <AttachmentChips state={state} client={client} />

        {state.showContactForm && <ContactForm state={state} client={client} />}
        {!state.showContactForm && state.feedbackRequested && (
          <FeedbackCard state={state} client={client} />
        )}
        {!state.showContactForm && !state.feedbackRequested && state.feedbackSubmitted && (
          <FeedbackSubmittedCard state={state} client={client} />
        )}
        {!state.showContactForm &&
          !state.feedbackRequested &&
          !state.feedbackSubmitted &&
          state.ended && <EndedCard client={client} />}

        {!cardPending && <Composer state={state} client={client} />}
      </>
    );
  }

  // 5. Unsupported type.
  return (
    <div className="rac-card text-center text-sm text-muted-foreground">
      This chat type is not supported.
    </div>
  );
}

function QuickReplies({ client }: { client: ChatClient | null }) {
  return (
    <div className="rac-quick-replies">
      {chatCopy.quickReplies.map((q) => (
        <button
          key={q.label}
          type="button"
          className="rac-quick-reply"
          onClick={() => {
            if (client) void client.sendMessage({ text: q.value, attachments: [] });
          }}
        >
          {q.label}
        </button>
      ))}
    </div>
  );
}

function FeedbackCard({ state, client }: { state: ChatState; client: ChatClient | null }) {
  const msg = state.config?.liveChat?.feedbackMessage ?? chatCopy.feedbackTitle;
  return (
    <div className="rac-card text-center">
      <p className="text-sm mb-3">{msg}</p>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          aria-label={chatCopy.feedbackPositiveLabel}
          onClick={() => void client?.sendFeedback("positive")}
          className="flex items-center justify-center w-10 h-10 rounded-full border border-border hover:bg-accent"
        >
          <ThumbsUp size={18} />
        </button>
        <button
          type="button"
          aria-label={chatCopy.feedbackNegativeLabel}
          onClick={() => void client?.sendFeedback("negative")}
          className="flex items-center justify-center w-10 h-10 rounded-full border border-border hover:bg-accent"
        >
          <ThumbsDown size={18} />
        </button>
      </div>
    </div>
  );
}

function FeedbackSubmittedCard({ state, client }: { state: ChatState; client: ChatClient | null }) {
  const note = state.config?.liveChat?.feedbackNote ?? "Thanks for your feedback.";
  return (
    <div className="rac-card text-center">
      <p className="text-sm mb-3">{note}</p>
      <button
        type="button"
        onClick={() => void client?.restartConversation()}
        className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm"
      >
        <RefreshCw size={14} /> {chatCopy.restartLabel}
      </button>
    </div>
  );
}

function EndedCard({ client }: { client: ChatClient | null }) {
  return (
    <div className="rac-card text-center">
      <button
        type="button"
        onClick={() => void client?.restartConversation()}
        className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm"
      >
        <RefreshCw size={14} /> {chatCopy.restartLabel}
      </button>
    </div>
  );
}
