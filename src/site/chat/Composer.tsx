import { useRef, useState } from "react";
import { Paperclip, Send, X } from "lucide-react";
import type { ChatClient, ChatState } from "./types";
import { chatCopy } from "@/lib/chat-widget-copy";

export function Composer({ state, client }: { state: ChatState; client: ChatClient | null }) {
  const [text, setText] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const attachments = state.attachments ?? [];
  const uploading = attachments.some((a) => a.status === "uploading");
  const ready = attachments.filter((a) => a.status === "uploaded").map((a) => a.url ?? "");
  const attachCfg = state.config?.liveChat?.attachments;
  const attachEnabled = attachCfg?.enabled ?? false;
  const atMax = attachCfg?.maxFiles ? attachments.length >= attachCfg.maxFiles : false;

  const canSendNow =
    !!state.canSend &&
    !uploading &&
    !state.captchaRequired &&
    (text.trim() !== "" || ready.length > 0);

  const send = async () => {
    if (!canSendNow || !client) return;
    const t = text;
    setText("");
    await client.sendMessage({ text: t, attachments: ready });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send();
    }
  };

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0] && client) void client.uploadAttachment(files[0]);
    e.target.value = "";
  };

  return (
    <div className="rac-chat-composer">
      {attachEnabled && (
        <>
          <button
            type="button"
            aria-label={chatCopy.attachLabel}
            disabled={atMax}
            onClick={() => fileRef.current?.click()}
            className="flex items-center justify-center w-9 h-9 rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40"
          >
            <Paperclip size={18} />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept={attachCfg?.acceptedTypes?.join(",")}
            className="hidden"
            onChange={onPick}
          />
        </>
      )}
      <textarea
        className="rac-chat-input"
        placeholder={chatCopy.inputPlaceholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKey}
        rows={1}
      />
      <button
        type="button"
        aria-label={chatCopy.sendLabel}
        onClick={() => void send()}
        disabled={!canSendNow}
        className="rac-send-btn"
      >
        <Send size={18} />
      </button>
    </div>
  );
}

export function AttachmentChips({
  state,
  client,
}: {
  state: ChatState;
  client: ChatClient | null;
}) {
  const attachments = state.attachments ?? [];
  if (attachments.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5 px-3 pb-1">
      {attachments.map((a) => (
        <div key={a.id} className="rac-attach-chip">
          <span className="truncate max-w-28">{a.name}</span>
          {a.status === "uploading" && a.progress != null && (
            <span className="text-muted-foreground text-xs">{Math.round(a.progress * 100)}%</span>
          )}
          {a.status === "failed" && (
            <span className="text-destructive text-xs">{a.failureText ?? "failed"}</span>
          )}
          <button
            type="button"
            aria-label="Remove"
            onClick={() => client?.removeAttachment(a.id)}
            className="text-muted-foreground hover:text-foreground"
          >
            <X size={12} />
          </button>
        </div>
      ))}
    </div>
  );
}
