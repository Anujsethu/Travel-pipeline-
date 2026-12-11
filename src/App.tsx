import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import {
  closeLoginNotice,
  openLoginNotice,
  setActiveSection,
} from "./store";

const sections = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
];

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { activeSection, loginNoticeOpen } = useSelector(
    (state: RootState) => state.page,
  );

  useEffect(() => {
    if (!loginNoticeOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") dispatch(closeLoginNotice());
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch, loginNoticeOpen]);

  function navigateTo(sectionId: string) {
    dispatch(setActiveSection(sectionId));
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={() => dispatch(setActiveSection("home"))}
          aria-label="Travel Seek home"
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            TRAVEL<span className="brand-slash">/</span>SEEK
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {sections.map((section) => (
            <a
              className={`nav-link${activeSection === section.id ? " is-active" : ""}`}
              href={`#${section.id}`}
              key={section.id}
              aria-current={activeSection === section.id ? "page" : undefined}
              onClick={() => dispatch(setActiveSection(section.id))}
            >
              {section.label}
            </a>
          ))}
          <button
            className="nav-login"
            type="button"
            onClick={() => dispatch(openLoginNotice())}
          >
            Login <span aria-hidden="true">↗</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              Your personalised travel guide
            </div>
            <h1>
              Discover
              <br />
              your <span>next destination.</span>
            </h1>
            <p className="hero-description">
              Travel Seek recommends destinations tailored to your interests,
              budget, and travel style — so every trip feels made for you.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#about-project">
                Explore features <span aria-hidden="true">↘</span>
              </a>
              <button
                className="text-button"
                type="button"
                onClick={() => navigateTo("features")}
              >
                How it works <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="hero-note">
              <span className="status-dot" />
              Smart recommendations. Real adventures.
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit-core">
              <span className="core-cross">✳</span>
            </div>
            <div className="orbit-label orbit-label-top">01 / INTENT</div>
            <div className="orbit-label orbit-label-bottom">STATE IN MOTION</div>
            <span className="orbit-spark spark-one" />
            <span className="orbit-spark spark-two" />
          </div>
          <a className="scroll-cue" href="#about-us">
            <span>Scroll to discover</span>
            <span className="scroll-line" aria-hidden="true" />
          </a>
        </section>

        <section className="intro-section section-wrap" id="about-us">
          <div className="section-index">01 <span>/</span> ABOUT US</div>
          <div className="intro-content">
            <p className="section-kicker">Travel made personal.</p>
            <h2>
              We believe every
              <br />
              journey should
              <br />
              <span>feel effortless.</span>
            </h2>
            <div className="intro-bottom">
              <p>
                Travel Seek is built around a simple idea: finding your next
                trip shouldn&apos;t be overwhelming. We combine smart
                recommendations with real traveller insights to surface
                destinations that match who you are.
              </p>
              <div className="intro-aside">
                <span className="aside-rule" />
                <span>Less searching.</span>
                <span>More exploring.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="project-section" id="about-project">
          <div className="section-wrap project-grid">
            <div className="project-heading">
              <div className="section-index">02 <span>/</span> THE PROJECT</div>
              <p className="section-kicker">Built for explorers.</p>
              <h2>
                Travel, made
                <br />
                <span>personal.</span>
              </h2>
            </div>
            <div className="project-copy">
              <p>
                Travel Seek analyses your preferences — from climate and
                cuisine to adventure level and budget — and surfaces
                destinations you&apos;ll actually love.
              </p>
              <p>
                Whether you&apos;re planning a weekend escape or a month-long
                adventure, our recommendation engine adapts to you and grows
                smarter with every trip.
              </p>
              <div className="project-meta">
                <span>BUILT WITH</span>
                <span>React <b>·</b> Redux Toolkit <b>·</b> TypeScript</span>
              </div>
            </div>
          </div>
          <div className="section-wrap feature-area" id="features">
            <div className="feature-heading">
              <div>
                <div className="section-index">03 <span>/</span> FEATURES</div>
                <h3>Smart features. Real results.</h3>
              </div>
              <span className="feature-count">01 — 03</span>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <span className="feature-number">01</span>
                <span className="feature-icon" aria-hidden="true">◉</span>
                <h4>Personalised picks</h4>
                <p>Destinations matched to your travel style, budget, and interests.</p>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </article>
              <article className="feature-card">
                <span className="feature-number">02</span>
                <span className="feature-icon feature-icon-lines" aria-hidden="true">≋</span>
                <h4>Real traveller insights</h4>
                <p>Curated tips and reviews from people who&apos;ve been there.</p>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </article>
              <article className="feature-card">
                <span className="feature-number">03</span>
                <span className="feature-icon" aria-hidden="true">✳</span>
                <h4>Plan with ease</h4>
                <p>Save favourites and build your itinerary in one place.</p>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <a
            className="brand footer-brand"
            href="#home"
            onClick={() => dispatch(setActiveSection("home"))}
            aria-label="Travel Seek home"
          >
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="brand-name">
              TRAVEL<span className="brand-slash">/</span>SEEK
            </span>
          </a>
          <div className="footer-message">
            <span>SEEK MORE. SEE MORE.</span>
            <p>Your next adventure is waiting.</p>
          </div>
          <a className="back-top" href="#home" aria-label="Back to top">
            ↑
          </a>
        </div>
        <div className="section-wrap footer-bottom">
          <span>© 2025 TRAVEL / SEEK</span>
          <span>MADE FOR EVERY EXPLORER</span>
        </div>
      </footer>

      {loginNoticeOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              dispatch(closeLoginNotice());
            }
          }}
        >
          <section
            className="login-notice"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => dispatch(closeLoginNotice())}
              aria-label="Close dialog"
            >
              ×
            </button>
            <span className="section-index">TRAVEL / SEEK</span>
            <h2 id="login-title">Not quite yet.</h2>
            <p>
              Sign-in isn&apos;t connected in this project yet. Stay tuned!
            </p>
            <button
              className="button button-dark"
              type="button"
              onClick={() => dispatch(closeLoginNotice())}
            >
              Got it
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
