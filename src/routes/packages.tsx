import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { CustomCursor, GrainOverlay, MagneticWrap } from "../components/MotionEffects";
import { SnowfallCanvas } from "../components/ChristmasEffects";
import { useChristmasMode } from "../lib/theme-settings";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Packages — ORU BOX by BUILDICY" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: PackagesPage,
});

const CLIENT_PACKAGES = [
  {
    number: "01",
    name: "Starter",
    tagline: "Essential web & social launch for growing businesses.",
    setupFee: "₹17,999",
    monthlyFee: "₹8,999",
    featured: false,
    setup: [
      "5-page custom website",
      "Domain + hosting (Year 1 included)",
      "FAQ chatbot setup",
      "Basic Google Business Profile + social setup",
      "Basic SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "4 Reels / month (shoot, edit, post)",
      "1 Free Reel Views Boost",
      "Basic local SEO",
      "Posting & page management",
      "Basic chatbot maintenance",
      "1 website edit / month",
    ],
    quoteUrl:
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Starter%20package%20(%E2%82%B917%2C999%20setup%20%2B%20%E2%82%B98%2C999%2Fmo).",
  },
  {
    number: "02",
    name: "Growth",
    tagline: "Our recommended full-stack web, reels & ads growth engine.",
    setupFee: "₹23,999",
    monthlyFee: "₹11,999",
    featured: true,
    badge: "MOST POPULAR",
    setup: [
      "8-page custom website",
      "Domain + hosting (Year 1 included)",
      "WhatsApp chatbot setup",
      "Full Google Business Profile + social setup",
      "Standard SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "8 Reels / month (shoot, edit, post)",
      "Boosting / ads management included",
      "Local SEO + 2 blogs / month",
      "Posting & page management",
      "Standard chatbot maintenance",
      "2 website edits / month",
    ],
    quoteUrl:
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Growth%20package%20(%E2%82%B923%2C999%20setup%20%2B%20%E2%82%B911%2C999%2Fmo).",
  },
  {
    number: "03",
    name: "Pro",
    tagline: "Maximum scale, branding kit & aggressive content output.",
    setupFee: "₹27,999",
    monthlyFee: "₹13,999",
    featured: false,
    setup: [
      "12+ page custom website",
      "Domain + hosting (Year 1 included)",
      "WhatsApp bot + lead capture setup",
      "Full Google Business Profile + social + branding kit",
      "Advanced SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "12 Reels / month (shoot, edit, post)",
      "Boosting / ads management + monthly report",
      "Full SEO + 4 blogs / month",
      "Posting & page management",
      "Advanced chatbot maintenance",
      "4 website edits / month",
    ],
    quoteUrl:
      "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20to%20go%20with%20the%20Pro%20package%20(%E2%82%B927%2C999%20setup%20%2B%20%E2%82%B913%2C999%2Fmo).",
  },
] as const;

function PackagesPage() {
  const christmasMode = useChristmasMode();
  const logoIconSrc = christmasMode ? "/images/oru-box-icon-xmas.webp" : "/images/oru-box-icon.webp";
  const logoWordmarkSrc = christmasMode ? "/images/oru-box-wordmark-xmas.webp" : "/images/oru-box-wordmark.webp";
  const logoIconSize = christmasMode ? { width: 220, height: 280 } : { width: 155, height: 240 };
  const logoWordmarkSize = christmasMode ? { width: 520, height: 159 } : { width: 420, height: 126 };

  useEffect(() => {
    const revealAllInView = () => {
      const vh = window.innerHeight || 900;
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed="true"])').forEach((el) => {
        if (el.getBoundingClientRect().top < vh + 120) {
          el.setAttribute("data-revealed", "true");
        }
      });
    };
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!targets.length) return;
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < (window.innerHeight || 900)) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 140px 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    const rafId = requestAnimationFrame(revealAllInView);
    window.addEventListener("scroll", revealAllInView, { passive: true });
    const safetyTimer = window.setTimeout(revealAllInView, 500);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", revealAllInView);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="page-shell" style={{ background: "var(--paper)" }}>
      <GrainOverlay />
      {christmasMode && <SnowfallCanvas density={0.75} />}
      <CustomCursor />
      <header className="packages-header">
        <div className="packages-header__inner">
          <a
            href="/"
            className="brand-lockup"
            aria-label="ORU BOX by BUILDICY home"
          >
            <img src={logoIconSrc} alt="ORU BOX logo" width={logoIconSize.width} height={logoIconSize.height} className="brand-lockup__icon" decoding="async" fetchPriority="high" />
            <div className="brand-lockup__text">
              <img src={logoWordmarkSrc} alt="oru box" width={logoWordmarkSize.width} height={logoWordmarkSize.height} className="brand-lockup__wordmark" decoding="async" fetchPriority="high" />
              <span className="brand-lockup__by">
                <span>by</span>
                <img src="/images/buildicy-logo.webp" alt="BUILDICY" width={64} height={60} className="brand-lockup__by-logo" decoding="async" />
                <strong>BUILDICY</strong>
              </span>
            </div>
          </a>
          <div className="packages-header__actions">
            <a href="tel:+919150890205" className="packages-phone">
              <Phone size={13} /> +91 91508 90205
            </a>
            <a href="/" className="button button--black packages-back-btn">
              VIEW PORTFOLIO <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </header>

      <section className="packages-section" style={{ borderBottom: "none", paddingTop: "clamp(54px, 7vw, 90px)" }}>
        <div className="section-shell">
          <div className="section-heading packages-enter" style={{ marginBottom: 44 }}>
            <div>
              <p className="eyebrow">
                <span className="eyebrow__dot eyebrow__dot--pink" /> CLIENT PROPOSAL · WEB &amp; DIGITAL
              </p>
              <h2>
                GROWTH<br />
                <span>PACKAGES.</span>
              </h2>
            </div>
            <p className="section-heading__aside">
              One-time setup + monthly retainer.
              <br />
              Built to launch fast and scale cleanly.
            </p>
          </div>

          <div className="package-grid">
            {CLIENT_PACKAGES.map((pkg, idx) => (
              <article
                className={pkg.featured ? "package-card package-card--featured" : "package-card"}
                key={pkg.name}
                data-reveal="scale"
                data-reveal-delay={String(idx)}
                data-cursor="SELECT"
              >
                <div className="package-card__head">
                  <div className="package-card__topline">
                    <span>{pkg.number} / PACKAGE</span>
                    {"badge" in pkg && pkg.badge && <span className="package-badge">{pkg.badge}</span>}
                  </div>
                  <h3>{pkg.name}</h3>
                  <p className="package-card__tagline">{pkg.tagline}</p>

                  <div className="packages-pricing-row">
                    <div>
                      <span className="packages-pricing-label">SETUP FEE</span>
                      <strong className="packages-pricing-value">{pkg.setupFee}</strong>
                    </div>
                    <div>
                      <span className="packages-pricing-label">MONTHLY RETAINER</span>
                      <strong
                        className={
                          pkg.featured
                            ? "packages-pricing-value packages-pricing-value--accent"
                            : "packages-pricing-value"
                        }
                      >
                        {pkg.monthlyFee}
                        <span className="packages-pricing-unit">/mo</span>
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="package-card__group">
                  <h4>SETUP &amp; LAUNCH</h4>
                  <ul>
                    {pkg.setup.map((item) => (
                      <li key={item}>
                        <Check size={14} strokeWidth={2.5} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="package-card__group">
                  <h4>MONTHLY RETAINER</h4>
                  <ul>
                    {pkg.monthly.map((item) => (
                      <li key={item}>
                        <Check size={14} strokeWidth={2.5} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="package-card__foot">
                  <a
                    className={pkg.featured ? "button button--pink package-cta" : "button button--black package-cta"}
                    href={pkg.quoteUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    CHOOSE {pkg.name.toUpperCase()} <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="package-custom" data-reveal="scale">
            <div className="package-custom__copy">
              <span className="package-custom__eyebrow">04 / CUSTOMISED PACKAGE</span>
              <h3>NEED A CUSTOM SCOPE?</h3>
              <p>
                Mix and match website pages, monthly reels, Meta ads, SEO, and AI automation built
                specifically for your business goals.
              </p>
            </div>
            <MagneticWrap strength={0.22}>
              <a
                className="button button--black package-custom__cta"
                href="https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20customised%20package%20quote."
                target="_blank"
                rel="noreferrer"
                data-cursor="CHAT"
              >
                GET CUSTOM QUOTE <ArrowUpRight size={17} />
              </a>
            </MagneticWrap>
          </div>
        </div>
      </section>
    </main>
  );
}
