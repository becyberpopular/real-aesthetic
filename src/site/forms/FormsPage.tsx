import { useEffect, useState } from "react";
import css from "@/styles/pages/forms.css?raw";
import { PageStyle } from "@/site/PageStyle";
import { SiteChrome } from "@/site/SiteChrome";
import { SiteLink } from "@/site/SiteLink";
import type { Lang } from "@/site/lang";
import type { PatientForm } from "@/site/forms-data";
import { COPY } from "./copy";
import { FormPicker } from "./FormPicker";

const NAV_LINK_STYLE = { color: "inherit", textDecoration: "none" } as const;

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

/**
 * /forms — the patient forms hub. One route serves both languages; the ES / EN
 * switcher on the page swaps the copy (and the chrome) without leaving the URL.
 * Spanish is the default because /forms is part of the Spanish site.
 */
export default function FormsPage() {
  const [lang, setLang] = useState<Lang>("es");
  const [selected, setSelected] = useState<PatientForm | null>(null);
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <PageStyle css={css} />

      <div className="lang-switcher" role="group" aria-label={t.langLabel}>
        <button
          type="button"
          className={lang === "en" ? "active" : undefined}
          aria-pressed={lang === "en"}
          onClick={() => setLang("en")}
        >
          EN
        </button>
        <span>·</span>
        <button
          type="button"
          className={lang === "es" ? "active" : undefined}
          aria-pressed={lang === "es"}
          onClick={() => setLang("es")}
        >
          ES
        </button>
      </div>

      <nav className="top" id="topnav">
        <SiteLink href={lang === "es" ? "/" : "/en/"} className="brand">
          <picture>
            <source media="(max-width: 768px)" srcSet="/img/logo-horizontal.webp" />
            <img src="/img/logo.webp" alt="Real Aesthetic Medical Spa" />
          </picture>
        </SiteLink>
        <ul>
          {t.nav.map((item) => (
            <li key={item.href} className={item.active ? "active" : undefined}>
              <SiteLink href={item.href} style={NAV_LINK_STYLE}>
                {item.label}
              </SiteLink>
            </li>
          ))}
        </ul>
        <SiteLink href={t.cta.href} className="nav-cta">
          {t.cta.label}
        </SiteLink>
      </nav>

      <main>
        <section className="page-hero forms-hero">
          <span className="pretitle">{t.pretitle}</span>
          <h1>
            {t.title[0]}
            <em>{t.title[1]}</em>
          </h1>
          <p className="lede">{t.lede}</p>
        </section>

        <section className="forms-section">
          <div className="forms-grid">
            <div className="forms-card">
              <span className="forms-step">{t.step}</span>
              <h2>{t.h2}</h2>
              <p className="forms-hint">{t.hint}</p>

              <FormPicker lang={lang} selected={selected} onSelect={setSelected} />

              <div className="forms-selected">
                <span className="forms-selected-label">{t.selectedLabel}</span>
                <p className={"forms-selected-name" + (selected ? "" : " is-empty")}>
                  {selected ? selected.name : t.noneSelected}
                </p>
              </div>

              {selected ? (
                <a
                  className="forms-submit"
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.submit}
                  <ArrowIcon />
                </a>
              ) : (
                <button className="forms-submit" type="button" disabled>
                  {t.submit}
                  <ArrowIcon />
                </button>
              )}

              <p className="forms-prompt">{selected ? t.opensNewTab : t.submitDisabled}</p>
            </div>

            <aside className="forms-aside">
              <div className="forms-help">
                <span className="eyebrow">{t.help.eyebrow}</span>
                <h3>{t.help.title}</h3>
                <p>{t.help.body}</p>
                <a
                  className="forms-help-link"
                  href="https://wa.me/17862443722"
                  target="_blank"
                  rel="noopener"
                >
                  {t.help.whatsapp} →
                </a>
                <a className="forms-help-link" href="tel:+17865805702">
                  {t.help.call} · +1 786-580-5702
                </a>
              </div>
              <div className="forms-note-card">
                <h4>{t.note.title}</h4>
                <p>{t.note.body}</p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <SiteChrome lang={lang} />
    </>
  );
}
