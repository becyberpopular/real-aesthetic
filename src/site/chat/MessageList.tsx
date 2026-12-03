import { useEffect, useRef } from "react";
import type { ChatClient, ChatMessage, ChatState } from "./types";
import { chatCopy } from "@/lib/chat-widget-copy";

/** Classify an attachment URL by extension for inline rendering. */
function kind(u: string): "video" | "audio" | "image" | "file" {
  if (/\.(mp4|mov|webm)(\?|$)/i.test(u)) return "video";
  if (/\.(mp3|m4a|wav|ogg)(\?|$)/i.test(u)) return "audio";
  if (/\.(png|jpe?g|gif|webp|heic)(\?|$)/i.test(u)) return "image";
  return "file";
}

function Attachment({ url }: { url: string }) {
  const k = kind(url);
  if (k === "image")
    return (
      <a href={url} target="_blank" rel="noreferrer">
        <img src={url} alt="" className="max-w-full rounded-md max-h-40" />
      </a>
    );
  if (k === "video") return <video src={url} controls className="max-w-full rounded-md max-h-48" />;
  if (k === "audio") return <audio src={url} controls className="w-full" />;
  const name = url.split("/").pop()?.split("?")[0] ?? "file";
  return (
    <a href={url} target="_blank" rel="noreferrer" className="underline text-sm">
      {name}
    </a>
  );
}

function Bubble({ msg }: { msg: ChatMessage }) {
  if (msg.direction === "system") {
    return <div className="rac-bubble rac-bubble-system">{msg.body}</div>;
  }
  const outbound = msg.direction === "outbound";
  const cls = [
    "rac-bubble",
    outbound ? "rac-bubble-outbound" : "rac-bubble-inbound",
    msg.status === "pending" ? "rac-bubble-pending" : "",
    msg.status === "failed" ? "rac-bubble-failed" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls}>
      {msg.body && <div>{msg.body}</div>}
      {msg.attachments && msg.attachments.length > 0 && (
        <div className="mt-1 flex flex-col gap-1">
          {msg.attachments.map((u, i) => (
            <Attachment key={i} url={u} />
          ))}
        </div>
      )}
      {msg.status === "failed" && (
        <div className="text-xs mt-1 text-destructive">Failed to send</div>
      )}
    </div>
  );
}

export function MessageList({ state, client }: { state: ChatState; client: ChatClient | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const messages = state.messages ?? [];
  const atBottomRef = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      atBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !atBottomRef.current) return;
    el.scrollTop = el.scrollHeight;
  }, [messages.length, state.agentTyping]);

  return (
    <div className="rac-chat-thread" ref={ref}>
      {state.hasMoreHistory && (
        <button
          type="button"
          onClick={() => client?.loadOlderMessages()}
          disabled={state.historyLoading}
          className="rac-bubble rac-bubble-system underline disabled:opacity-50"
        >
          {state.historyLoading ? "Loading…" : chatCopy.historyLabel}
        </button>
      )}
      {messages.map((m) => (
        <Bubble key={m.id} msg={m} />
      ))}
      {state.agentTyping && (
        <div className="rac-typing" aria-label="Agent is typing">
          <span />
          <span />
          <span />
        </div>
      )}
    </div>
  );
}
