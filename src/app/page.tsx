import { HomeClosing, HomeContent } from "./components/HomeContent";
import { InteractiveNav } from "./components/InteractiveNav";
import { TypewriterText } from "./components/TypewriterText";
import { BOOKING_URL, SERVICE_AREA } from "./constants";

export default function Home() {
  return (
    <>
      {/* Skip link for accessibility */}
      <a href="#main-content" className="sr-only" style={{ position: 'absolute', top: 0, left: 0, zIndex: 9999 }}>
        Skip to main content
      </a>

      {/* ═══ NAV — Client component for scroll spy + dark zone ═══ */}
      <InteractiveNav />

      <main id="main-content">
        {/* ═══ HERO — Server-rendered with client typewriter ═══ */}
        <header
          className="hero"
          aria-label={`Welcome to Mendli Health — Virtual Functional Medicine in ${SERVICE_AREA}`}
        >
          {/* Grain texture overlay */}
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-blob hero-blob-sage" aria-hidden="true" />
          <div className="hero-blob hero-blob-sand" aria-hidden="true" />
          {/* Morphing organic shape */}
          <div className="hero-morph" aria-hidden="true" />
          {/* Radial light behind text */}
          <div className="hero-light" aria-hidden="true" />

          {/* Content — all text server-rendered */}
          <div className="hero-center">
            <h1>
              <span className="hero-heading-lead">Your health,</span><br />
              <TypewriterText />
              {/* sr-only fallback: crawlers and screen readers see all keywords */}
              <span className="sr-only">
                listened to, understood, investigated, answered.
              </span>
            </h1>
            <p className="hero-p" data-geo="definition">
              Root-cause functional medicine with 60–90 minute visits, advanced
              diagnostics, and a provider who actually listens. Virtual visits
              across {SERVICE_AREA}.
            </p>
            <div className="hero-actions">
              <a
                href={BOOKING_URL}
                className="btn btn-g"
                title="Schedule Your First Functional Medicine Visit"
              >
                Schedule Now
              </a>
              <a
                href="#about"
                className="btn btn-o"
                title="Learn More about Mendli Health"
              >
                Learn More
              </a>
            </div>
          </div>
        </header>

        <HomeContent />
      </main>

      <HomeClosing />
    </>
  );
}
