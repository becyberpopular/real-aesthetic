import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import type { Lang } from "@/site/lang";
import { PATIENT_FORMS, normalizeFormText, type PatientForm } from "@/site/forms-data";
import { COPY } from "./copy";

const LIST_ID = "forms-listbox";
const PANEL_ID = "forms-panel";

function Chevron() {
  return (
    <svg
      className="chev"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

type Props = {
  lang: Lang;
  selected: PatientForm | null;
  onSelect: (form: PatientForm) => void;
};

/**
 * Searchable dropdown over the 25 patient forms.
 * Filtering is case- and accent-insensitive; the list is keyboard navigable and
 * scrolls inside the panel so it stays usable on a 393px-wide phone.
 */
export function FormPicker({ lang, selected, onSelect }: Props) {
  const t = COPY[lang].picker;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const filtered = useMemo(() => {
    const q = normalizeFormText(query.trim());
    if (!q) return PATIENT_FORMS;
    return PATIENT_FORMS.filter((f) => normalizeFormText(f.name).includes(q));
  }, [query]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    // On phones the panel is taller than the space left under the trigger:
    // centre the picker so the whole result list is reachable without hunting.
    if (window.innerWidth <= 768) {
      rootRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const options = listRef.current?.querySelectorAll<HTMLElement>('[role="option"]');
    options?.[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const choose = (form: PatientForm) => {
    onSelect(form);
    setOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  };

  const onSearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const form = filtered[activeIndex];
      if (form) choose(form);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const countLabel = query.trim()
    ? `${filtered.length} ${t.ofTotal} ${PATIENT_FORMS.length} ${t.available}`
    : `${PATIENT_FORMS.length} ${t.available}`;

  return (
    <div className="forms-combo" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={"forms-trigger" + (open ? " is-open" : "")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => {
          setQuery("");
          setActiveIndex(0);
          setOpen((o) => !o);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            setOpen(false);
          }
        }}
      >
        <span className={selected ? "forms-trigger-value" : "forms-trigger-placeholder"}>
          {selected ? selected.name : t.placeholder}
        </span>
        <Chevron />
      </button>

      {open && (
        <div className="forms-panel" id={PANEL_ID}>
          <div className="forms-search">
            <SearchIcon />
            <input
              ref={inputRef}
              type="text"
              role="searchbox"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onSearchKeyDown}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchLabel}
              aria-controls={LIST_ID}
              aria-autocomplete="list"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
            />
            {query && (
              <button
                type="button"
                className="forms-clear"
                aria-label={t.clear}
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
              >
                {t.clear} ×
              </button>
            )}
          </div>

          <p className="forms-count" aria-live="polite">
            {countLabel}
          </p>

          <ul
            className="forms-list"
            id={LIST_ID}
            role="listbox"
            aria-label={t.listLabel}
            ref={listRef}
          >
            {filtered.map((form, index) => {
              const isSelected = selected?.url === form.url;
              return (
                <li key={form.url} role="none">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={
                      "forms-option" +
                      (index === activeIndex ? " is-active" : "") +
                      (isSelected ? " is-selected" : "")
                    }
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => choose(form)}
                  >
                    <span>{form.name}</span>
                    {isSelected && <CheckIcon />}
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && <li className="forms-empty">{t.empty}</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
