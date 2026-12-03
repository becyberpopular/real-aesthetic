import { useEffect, useMemo, useRef, useState } from "react";
import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import type { ChatClient, ChatState, ContactField } from "./types";
import { chatCopy } from "@/lib/chat-widget-copy";

const displayNames =
  typeof Intl !== "undefined" && "DisplayNames" in Intl
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;
const regionName = (c: string) => displayNames?.of(c) ?? c;

function localeRegion(): CountryCode | null {
  if (typeof navigator === "undefined") return null;
  const tag = navigator.language || "";
  const parts = tag.split("-");
  const region = parts[1];
  if (region) return region.toUpperCase() as CountryCode;
  return null;
}

function PhoneField({
  field,
  state,
  onChange,
}: {
  field: ContactField;
  state: ChatState;
  onChange: (key: string, value: string) => void;
}) {
  const [raw, setRaw] = useState("");
  const [country, setCountry] = useState<CountryCode>(
    (state.detectedCountry as CountryCode) ?? localeRegion() ?? "US",
  );
  useEffect(() => {
    if (!raw && state.detectedCountry) setCountry(state.detectedCountry as CountryCode);
  }, [state.detectedCountry, raw]);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const countries = useMemo(
    () =>
      getCountries()
        .map((c) => ({
          c,
          name: regionName(c),
          dial: `+${getCountryCallingCode(c)}`,
        }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (listRef.current && !listRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const update = (text: string, c: CountryCode = country) => {
    setRaw(text);
    const p = parsePhoneNumberFromString(text, c);
    onChange(field.value, p?.isValid() ? p.number : "");
  };

  return (
    <div className="relative flex gap-2">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="px-2 py-2 rounded-md border border-border bg-background text-sm flex-shrink-0"
      >
        +{getCountryCallingCode(country)}
      </button>
      {open && (
        <div ref={listRef} role="listbox" className="rac-country-list">
          <input
            autoFocus
            placeholder="Search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full px-3 py-2 border-b border-border bg-transparent outline-none text-sm"
          />
          <div className="max-h-44 overflow-y-auto">
            {countries
              .filter((x) => x.name.toLowerCase().includes(q.toLowerCase()))
              .map((x) => (
                <div
                  key={x.c}
                  role="option"
                  aria-selected={x.c === country}
                  onClick={() => {
                    setCountry(x.c);
                    setOpen(false);
                    update(raw, x.c);
                  }}
                  className="px-3 py-2 text-sm cursor-pointer hover:bg-accent flex justify-between"
                >
                  <span>{x.name}</span>
                  <span className="text-muted-foreground">{x.dial}</span>
                </div>
              ))}
          </div>
        </div>
      )}
      <input
        type="tel"
        name={field.value}
        required={field.required}
        placeholder={field.placeholder}
        value={raw}
        onChange={(e) => update(e.target.value)}
        className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring"
      />
    </div>
  );
}

export function ContactForm({
  state,
  client,
  onBack,
}: {
  state: ChatState;
  client: ChatClient | null;
  onBack?: () => void;
}) {
  const fields = state.config?.contactForm?.fields ?? [];
  const compliance = state.config?.compliance;
  const [values, setValues] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState<boolean>(compliance?.defaultConsentCheck ?? false);
  const [missing, setMissing] = useState<string[]>([]);
  const submitting = state.requestState === "in_progress";

  const setField = (key: string, value: string) => setValues((v) => ({ ...v, [key]: value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state.captchaRequired) return;
    const req = fields.filter((f) => f.required);
    const miss = req
      .filter((f) => {
        const val = values[f.value]?.trim() ?? "";
        if (f.dataType === "PHONE") {
          const p = parsePhoneNumberFromString(val, localeRegion() ?? "US");
          return !p?.isValid();
        }
        return !val;
      })
      .map((f) => f.label);
    if (miss.length) {
      setMissing(miss);
      return;
    }
    if (compliance?.consentRequired && !consent) {
      setMissing(["consent"]);
      return;
    }
    setMissing([]);
    const payload = Object.fromEntries(fields.map((f) => [f.value, values[f.value] ?? ""]));
    await client?.submitContactForm({ ...payload, consentGiven: consent });
  };

  return (
    <form onSubmit={onSubmit} className="rac-card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm">{chatCopy.formTitle}</h3>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            {chatCopy.formBackLabel}
          </button>
        )}
      </div>
      {fields.map((f) => (
        <div key={f.value} className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground">
            {f.label}
            {f.required ? " *" : ""}
          </label>
          {f.dataType === "TEXTAREA" ? (
            <textarea
              name={f.value}
              placeholder={f.placeholder}
              required={f.required}
              value={values[f.value] ?? ""}
              onChange={(e) => setField(f.value, e.target.value)}
              rows={3}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring resize-none"
            />
          ) : f.dataType === "PHONE" ? (
            <PhoneField field={f} state={state} onChange={setField} />
          ) : (
            <input
              type={f.dataType === "EMAIL" ? "email" : "text"}
              name={f.value}
              placeholder={f.placeholder}
              required={f.required}
              value={values[f.value] ?? ""}
              onChange={(e) => setField(f.value, e.target.value)}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring"
            />
          )}
        </div>
      ))}

      {compliance?.consentText && (
        <p className="text-xs text-muted-foreground">{compliance.consentText}</p>
      )}
      {compliance?.showConsentCheckbox && (
        <label className="flex items-start gap-2 text-xs">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5"
          />
          <span className="text-muted-foreground">
            {compliance.consentText ?? "I consent to be contacted."}
          </span>
        </label>
      )}

      {missing.length > 0 && (
        <p className="text-xs text-destructive">Please complete: {missing.join(", ")}</p>
      )}
      {state.error?.field && <p className="text-xs text-destructive">{state.error.message}</p>}

      <button
        type="submit"
        disabled={submitting || state.captchaRequired}
        className="rounded-md bg-primary text-primary-foreground py-2 text-sm font-medium disabled:opacity-50"
      >
        {submitting ? "Sending…" : chatCopy.formSubmitLabel}
      </button>
    </form>
  );
}
