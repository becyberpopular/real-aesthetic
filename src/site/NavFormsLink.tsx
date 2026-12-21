import type { CSSProperties } from "react";
import type { Lang } from "./lang";
import { SiteLink } from "./SiteLink";

/**
 * The "Formularios / Forms" item shared by every page's desktop nav (nav.top).
 * Kept in one place so the label stays bilingual and identical site-wide.
 */
export function NavFormsLink({ lang, style }: { lang: Lang; style?: CSSProperties }) {
  return (
    <li>
      <SiteLink href="/forms/" style={style}>
        {lang === "es" ? "Formularios" : "Forms"}
      </SiteLink>
    </li>
  );
}
