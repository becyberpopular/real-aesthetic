// Page markup converted from https://realaestheticmedspa.com/the-real-aesthetic-club/
import css from "@/styles/pages/club.css?raw";
import { PageStyle } from "@/site/PageStyle";
import { SiteChrome } from "@/site/SiteChrome";
import { SiteLink } from "@/site/SiteLink";
import { NavFormsLink } from "@/site/NavFormsLink";
import { useTopNavOnScroll } from "@/site/behaviors";

export default function ClubEn() {
  useTopNavOnScroll();
  return (
    <>
      <PageStyle css={css} />
      <div className="lang-switcher" aria-label="Language">
        <SiteLink href="/the-real-aesthetic-club/" className="active">
          EN
        </SiteLink>
        <span>·</span>
        <SiteLink href="/el-club-real-aesthetic/">ES</SiteLink>
      </div>{" "}
      <nav className="top">
        {" "}
        <SiteLink href="/en/" className="brand">
          {" "}
          <picture>
            <source media="(max-width: 768px)" srcSet="/img/logo-horizontal.webp" />
            <img src="/img/logo.webp" alt="Real Aesthetic Medical Spa" />
          </picture>{" "}
        </SiteLink>{" "}
        <ul>
          <li>
            <SiteLink href="/en/" style={{ color: "inherit", textDecoration: "none" }}>
              Home
            </SiteLink>
          </li>
          <li>
            <SiteLink href="/procedures/">Treatments</SiteLink>
          </li>
          <li>
            <SiteLink href="/about/">Practitioner</SiteLink>
          </li>
          <li className="active">
            <SiteLink href="/the-real-aesthetic-club/">The Club</SiteLink>
          </li>
          <li>
            <SiteLink href="/financing/" style={{ color: "inherit", textDecoration: "none" }}>
              Financing
            </SiteLink>
          </li>
          <NavFormsLink lang="en" />
          <li>
            <SiteLink href="/contact/">Contact</SiteLink>
          </li>
        </ul>{" "}
        <SiteLink href="/book/" className="nav-cta">
          Book
        </SiteLink>{" "}
      </nav>{" "}
      <main>
        {" "}
        <section className="page-hero">
          {" "}
          <span className="pretitle">Membership</span>{" "}
          <h1>
            Welcome to <em>The Real Aesthetic Club</em>.
          </h1>{" "}
          <p className="lede">
            One single plan at $199 a month: a Fotona laser every month and 15% off all products and
            services.
          </p>{" "}
        </section>{" "}
        <section className="pillars">
          {" "}
          <header className="pillars-header">
            {" "}
            <h2>
              The Club in a few words — three reasons to <em>care for yourself all year</em>.
            </h2>{" "}
          </header>{" "}
          <div className="pillars-grid">
            {" "}
            <article className="pillar">
              {" "}
              <h3>One Fotona laser a month</h3>{" "}
              <p>One session included every month with your membership.</p>{" "}
            </article>{" "}
            <article className="pillar">
              {" "}
              <h3>15% off everything</h3> <p>On all of the clinic's products and services.</p>{" "}
            </article>{" "}
            <article className="pillar">
              {" "}
              <h3>One simple plan</h3> <p>$199 a month, with no tiers to compare.</p>{" "}
            </article>{" "}
          </div>{" "}
        </section>{" "}
        <section className="plan">
          {" "}
          <article className="plan-card">
            {" "}
            <div className="img" role="img" aria-label="Real Aesthetic Club" />{" "}
            <div className="body">
              {" "}
              <span className="eyebrow">Real Aesthetic Club</span> <h3>Real Aesthetic Club</h3>{" "}
              <p className="price">
                $199 <em>/ month</em>
              </p>{" "}
              <p className="desc">
                Made for those who care for their skin all year long: a laser session included every
                month and savings on everything else.
              </p>{" "}
              <span className="perks-label">Every month</span>{" "}
              <ul>
                <li>
                  <strong>1 Fotona laser a month</strong> — Excludes Fotona 4D and full body laser
                  hair removal.
                </li>
                <li>
                  <strong>15% off</strong> — On all products and services.
                </li>
              </ul>{" "}
              <div className="ctas">
                {" "}
                <a
                  className="primary"
                  target="_blank"
                  rel="noopener"
                  href="https://api.becyberpopular.com/payment-link/6b2ae1f7a17ab0498e058838"
                >
                  Join the Club →
                </a>{" "}
                <SiteLink className="secondary" href="/book/">
                  Book a consultation
                </SiteLink>{" "}
              </div>{" "}
              <p className="fine">
                $199 is charged every month to the payment method you use. Questions before joining?
                Write to us on WhatsApp.
              </p>{" "}
            </div>{" "}
          </article>{" "}
        </section>{" "}
        <section className="rules">
          {" "}
          <header className="rules-header">
            {" "}
            <h2>
              How the Club works — what to know <em>before you join</em>.
            </h2>{" "}
            <p className="lede">
              What your monthly laser includes, where your 15% applies and how to sign up.
            </p>{" "}
          </header>{" "}
          <div className="rules-grid">
            {" "}
            <article className="rule">
              {" "}
              <div className="num">01</div>{" "}
              <div className="body">
                {" "}
                <h3>Your monthly laser</h3>{" "}
                <p>
                  Every month includes one Fotona laser session. Fotona 4D and full body laser hair
                  removal don't count as the monthly laser.
                </p>{" "}
              </div>{" "}
            </article>{" "}
            <article className="rule">
              {" "}
              <div className="num">02</div>{" "}
              <div className="body">
                {" "}
                <h3>Your 15% applies there too</h3>{" "}
                <p>
                  Fotona 4D and full body laser hair removal do get your 15% off, like all products
                  and services.
                </p>{" "}
              </div>{" "}
            </article>{" "}
            <article className="rule">
              {" "}
              <div className="num">03</div>{" "}
              <div className="body">
                {" "}
                <h3>Ideal if you need several sessions</h3>{" "}
                <p>
                  Many treatments take several sessions. As a member, your 15% off applies to each
                  one.
                </p>{" "}
              </div>{" "}
            </article>{" "}
            <article className="rule">
              {" "}
              <div className="num">04</div>{" "}
              <div className="body">
                {" "}
                <h3>How to join</h3>{" "}
                <p>
                  Sign up and pay online with the Join the Club button. To book your monthly laser,
                  call us or write to us on WhatsApp.
                </p>{" "}
              </div>{" "}
            </article>{" "}
          </div>{" "}
        </section>{" "}
        <section className="final-cta">
          {" "}
          <h2>
            Questions about the Club? <em>Let's talk</em>.
          </h2>{" "}
          <p className="lede">
            A 45-minute consultation to understand your skin, your goals and how the Club can
            support you. No obligation, with the eye of our clinical team.
          </p>{" "}
          <div className="ctas">
            {" "}
            <SiteLink className="primary" href="/book/">
              Book a consultation →
            </SiteLink>{" "}
            <a
              className="secondary"
              href="https://wa.me/17862443722"
              target="_blank"
              rel="noopener"
            >
              Write on WhatsApp
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <p className="club-smallprint">
          If you cancel, your Real Aesthetic Club membership ends right away and you lose any
          remaining benefits, even if the month isn’t over.
        </p>{" "}
      </main>{" "}
      {/* FOOTER */}{" "}
      <nav className="bottom-bar" aria-label="Mobile navigation">
        {" "}
        <SiteLink href="/en/" className="bb-item" aria-label="Home">
          {" "}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V11z" />
          </svg>{" "}
          <span>Home</span>{" "}
        </SiteLink>{" "}
        <SiteLink href="/procedures/" className="bb-item" aria-label="Treatments">
          {" "}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>{" "}
          <span>Treatments</span>{" "}
        </SiteLink>{" "}
        <SiteLink href="/book/" className="bb-cta" aria-label="Book">
          {" "}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <polyline points="9 16 11 18 15 14" />
          </svg>{" "}
        </SiteLink>{" "}
        <SiteLink href="/the-real-aesthetic-club/" className="bb-item" aria-label="The Club">
          {" "}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
          </svg>{" "}
          <span>Club</span>{" "}
        </SiteLink>{" "}
        <a
          href="https://wa.me/17862443722"
          target="_blank"
          rel="noopener"
          className="bb-item"
          aria-label="WhatsApp"
        >
          {" "}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>{" "}
          <span>WhatsApp</span>{" "}
        </a>{" "}
      </nav>
      <SiteChrome lang="en" />
    </>
  );
}
