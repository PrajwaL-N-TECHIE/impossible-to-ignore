import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import type { AdminProject, AdminReel } from "../lib/admin-store";
import { useChristmasMode } from "../lib/theme-settings";

const SUPABASE_URL = "https://vjoidsvqghfviiqluhcq.supabase.co";
const SUPABASE_KEY = "sb_publishable_ej0zYqQqayLZA-cKafW2hQ_Wh81NmwT";
const SITE_URL = "https://portfolio.buildicy.com";

async function fetchPublicTable<T>(table: string): Promise<T[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&order=created_at.asc`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
  });
  if (!res.ok) return [];
  return (await res.json()) as T[];
}
import {
  CustomCursor,
  CursorAura,
  GrainOverlay,
  MagneticWrap,
  ScrollRail,
  TiltCard,
  useScrollPhysics,
} from "../components/MotionEffects";
import {
  ButtonSnowCap,
  CandyHolly,
  FooterCornerLights,
  HeaderSnowCap,
  SantaHat,
  SnowfallCanvas,
  StringLights,
} from "../components/ChristmasEffects";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ExternalLink,
  Globe,
  Instagram,
  Megaphone,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
const kindredDropImage = { url: "/images/kindred-drop.webp" };
const rsTechnologiesImage = { url: "/images/rs-technologies.webp" };
const vibeStayImage = { url: "/images/vibestayy.webp" };
const kRamenImage = { url: "/images/k-ramen.webp" };
const ghostNoodleImage = { url: "/images/ghost-noodle.webp" };
const dharaniDatesImage = { url: "/images/dharani-dates.webp" };
const reelOneCover = { url: "/images/reel-01-cover.webp" };
const reelTwoCover = { url: "/images/reel-02-cover.webp" };
const reelThreeCover = { url: "/images/reel-03-cover.webp" };
const reelFiveCover = { url: "/images/reel-05-cover.webp" };
const reelSixCover = { url: "/images/reel-06-cover.webp" };
const reelSevenCover = { url: "/images/reel-07-cover.webp" };
const reelEightCover = { url: "/images/reel-08-cover.webp" };

const websites = [
  {
    number: "01",
    name: "KindredWear",
    kind: "Fashion / E-commerce",
    url: "https://kindred-drop-site.vercel.app/",
    image: kindredDropImage.url,
    alt: "KindredWear online store, captured from the live website",
    color: "peach",
  },
  {
    number: "02",
    name: "RS Technologies",
    kind: "Confectionery / Manufacturing",
    url: "https://rstechnologies.vercel.app/",
    image: rsTechnologiesImage.url,
    alt: "RS Technologies website for premium confectionery manufacturing",
    color: "blue",
  },
  {
    number: "03",
    name: "VibeStay",
    kind: "Travel / Hospitality",
    url: "https://vibestayy.netlify.app/",
    image: vibeStayImage.url,
    alt: "VibeStay live travel and hospitality website",
    color: "green",
  },
  {
    number: "04",
    name: "K Ramen",
    kind: "Food / Hospitality",
    url: "https://k-ramen.vercel.app/",
    image: kRamenImage.url,
    alt: "K Ramen live restaurant website featuring a bowl of ramen",
    color: "red",
  },
  {
    number: "05",
    name: "Ghost Noodle",
    kind: "Food / Nightlife",
    url: "https://ghost-noodle-nightlife.vercel.app/",
    image: ghostNoodleImage.url,
    alt: "Ghost Noodle live late-night ramen website",
    color: "lilac",
  },
  {
    number: "06",
    name: "Dharani Dates",
    kind: "Food / E-commerce",
    url: "https://dharani-dates.vercel.app/",
    image: dharaniDatesImage.url,
    alt: "Dharani Dates and Dry Fruits live online store",
    color: "cream",
  },
] as const;

const reels = [
  {
    id: "Dc7ojqTTwpo",
    creator: "Lotus Grand Projects",
    title: "Building Trust. Delivering Excellence.",
    category: "Construction",
    cover: reelOneCover.url,
    video: "/videos/reel-01.mp4",
  },
  {
    id: "DckPcgsPGfm",
    creator: "Brindhavan Vidyalaya",
    title: "Bringing traditions to life",
    category: "Onam celebration",
    cover: reelTwoCover.url,
    video: "/videos/reel-02.mp4",
  },
  {
    id: "DOlUswcAa6B",
    creator: "Famewalk Modeling",
    title: "First ever Modeling Workshop",
    category: "Fashion workshop",
    cover: reelThreeCover.url,
    video: "/videos/reel-03.mp4",
  },
  {
    id: "Dg2GA1QKtu5",
    creator: "ChicLove Fashion",
    title: "Style that turns every rack",
    category: "Fashion boutique",
    cover: reelFiveCover.url,
    video: "/videos/reel-05.mp4",
  },
  {
    id: "Dg-EizekjpR",
    creator: "Lotus Hyundai",
    title: "Hyundai VERNA — Drive the story",
    category: "Automotive",
    cover: reelSixCover.url,
    video: "/videos/reel-06.mp4",
  },
  {
    id: "DgVDCGPt-6o",
    creator: "The Surprise Makers",
    title: "Celebrations made unforgettable",
    category: "Events & Celebrations",
    cover: reelSevenCover.url,
    video: "/videos/reel-07.mp4",
  },
  {
    id: "Dg9Q3Dpx87T",
    creator: "Prolife Fitness",
    title: "Power, sweat, and momentum",
    category: "Fitness",
    cover: reelEightCover.url,
    video: "/videos/reel-08.mp4",
  },
] as const;

const services = [
  {
    number: "01",
    icon: Megaphone,
    title: "Digital\nMarketing",
    details: "Meta Ads, social media, Reels and creative campaigns that give the scroll a reason to stop.",
    chips: ["META ADS", "SOCIAL", "REELS"],
    className: "service-card--yellow",
  },
  {
    number: "02",
    icon: Globe,
    title: "Web\nDevelopment",
    details: "Business websites and e-commerce experiences designed to make the next click feel obvious.",
    chips: ["WEBSITES", "E-COMMERCE", "DESIGN"],
    className: "service-card--pink",
  },
  {
    number: "03",
    icon: Bot,
    title: "AI &\nAutomation",
    details: "AI agents and intelligent business workflows that take repetitive work off your plate.",
    chips: ["AI AGENTS", "WORKFLOWS", "AUTOMATION"],
    className: "service-card--paper",
  },
] as const;

const introSlides = [
  {
    line1: "Small scroll.",
    line2: "Big main-character energy.",
    body: "We bring sharp creative, digital craft and a healthy dislike of “just another” to the brands we build with.",
  },
  {
    line1: "Zero templates.",
    line2: "Built to own the feed.",
    body: "Every website, reel, and campaign is engineered from scratch to stop the thumb and drive real growth.",
  },
  {
    line1: "Fast ships.",
    line2: "Impossible to ignore.",
    body: "Strategy, production, and AI automation under one roof—moving at the speed your brand deserves.",
  },
] as const;

const packages = [
  {
    number: "01",
    name: "Starter",
    tagline: "Essential web & social launch for growing brands.",
    featured: false,
    setup: [
      "5-page custom website",
      "Domain + hosting (Year 1 included)",
      "FAQ chatbot setup",
      "Basic Google Business Profile & social setup",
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
    quoteUrl: "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20quote%20for%20the%20Starter%20package.",
  },
  {
    number: "02",
    name: "Growth",
    tagline: "Our most popular full-stack web, reels & ads engine.",
    featured: true,
    badge: "MOST POPULAR",
    setup: [
      "8-page custom website",
      "Domain + hosting (Year 1 included)",
      "WhatsApp chatbot setup",
      "Full Google Business Profile & social setup",
      "Standard SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "8 Reels / month (shoot, edit, post)",
      "Boosting & ads management included",
      "Local SEO + 2 blogs / month",
      "Posting & page management",
      "Standard chatbot maintenance",
      "2 website edits / month",
    ],
    quoteUrl: "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20quote%20for%20the%20Growth%20package.",
  },
  {
    number: "03",
    name: "Pro",
    tagline: "Maximum scale, branding kit & aggressive growth.",
    featured: false,
    setup: [
      "12+ page custom website",
      "Domain + hosting (Year 1 included)",
      "WhatsApp bot + lead capture setup",
      "Full Google Business & social + branding kit",
      "Advanced SEO setup (keywords, on-page, speed)",
    ],
    monthly: [
      "12 Reels / month (shoot, edit, post)",
      "Boosting & ads management + monthly report",
      "Full SEO + 4 blogs / month",
      "Posting & page management",
      "Advanced chatbot maintenance",
      "4 website edits / month",
    ],
    quoteUrl: "https://wa.me/919150890205?text=Hi%20ORU%20BOX%20by%20BUILDICY%2C%20I%27d%20like%20a%20quote%20for%20the%20Pro%20package.",
  },
] as const;

const profiles = [
  {
    name: "ChicLove Fashion",
    handle: "@chiclovefashion_official__clf",
    url: "https://www.instagram.com/chiclovefashion_official__clf/",
    index: "01",
  },
  {
    name: "Lotus Grand Projects",
    handle: "@lotusgrandprojects",
    url: "https://www.instagram.com/lotusgrandprojects/",
    index: "02",
  },
  {
    name: "Brindhavan Vidyalaya",
    handle: "@brindhavan_vidhyalaya",
    url: "https://www.instagram.com/brindhavan_vidhyalaya/",
    index: "03",
  },
  {
    name: "Famewalk Modeling",
    handle: "@ajmall_official",
    url: "https://www.instagram.com/ajmall_official/",
    index: "04",
  },
] as const;

const SEO_KEYWORDS = [
  "ORU BOX",
  "ORU BOX by BUILDICY",
  "BUILDICY",
  "creative digital marketing agency",
  "digital marketing agency India",
  "web development agency",
  "custom website design",
  "e-commerce website development",
  "React web development",
  "high-converting landing pages",
  "Instagram Reels production",
  "viral Reels agency",
  "social media marketing agency",
  "social media management",
  "Meta Ads agency",
  "Facebook and Instagram Ads",
  "performance marketing",
  "lead generation agency",
  "SEO agency India",
  "local SEO services",
  "technical SEO optimization",
  "Google Business Profile optimization",
  "AI automation agency",
  "AI agents for business",
  "WhatsApp chatbot setup",
  "FAQ chatbot automation",
  "intelligent business workflows",
  "branding and creative direction",
  "restaurant website design",
  "fashion e-commerce agency",
  "real estate digital marketing",
  "hospitality marketing",
  "fitness brand marketing",
  "content creation agency",
].join(", ");

const faqs = [
  {
    q: "What services does ORU BOX by BUILDICY offer?",
    a: "We combine three growth engines under one roof: digital marketing (Meta Ads, social media management, Instagram Reels shoot/edit/post, and local SEO), custom web development (fast business websites, e-commerce storefronts, and conversion-focused landing pages), and AI automation (WhatsApp chatbots, FAQ bots, lead capture, and intelligent business workflows).",
  },
  {
    q: "How much does a custom website or digital marketing package cost?",
    a: "We offer three flexible tiers — Starter (5-page custom website, FAQ chatbot, basic SEO, and 4 Reels/month), Growth (8-page website, WhatsApp chatbot, ads management, local SEO + blogs, and 8 Reels/month), and Pro (12+ page website, lead-capture bot, branding kit, full SEO, and 12 Reels/month) — plus custom scopes tailored to your goals. Call or WhatsApp +91 91508 90205 for a quote.",
  },
  {
    q: "Do you handle Instagram Reels shooting, editing, posting, and Meta Ads?",
    a: "Yes. Every monthly retainer covers end-to-end social media production — concept planning, shooting, high-retention editing, posting, page management, and boosting or Meta Ads campaigns designed to turn views into qualified leads and store visits.",
  },
  {
    q: "How can AI automation and WhatsApp chatbots help my business?",
    a: "Our AI agents and WhatsApp chatbots answer customer questions 24/7, qualify leads instantly, capture enquiries directly from Instagram or your website, and automate repetitive follow-ups so your team spends less time replying manually and closes more sales.",
  },
  {
    q: "Are your websites mobile-friendly, fast, and SEO-optimized?",
    a: "Every website we build is custom-coded with zero templates, mobile-first responsive layouts, compressed WebP media, clean semantic HTML, structured JSON-LD schema, on-page keyword targeting, and technical speed optimization to help your brand rank organically on Google.",
  },
  {
    q: "Which industries and businesses do you work with?",
    a: "Our live client portfolio spans fashion and e-commerce, confectionery manufacturing, travel and hospitality, restaurants and nightlife, food brands, real estate and construction, education, automotive, events, and fitness studios across India and beyond.",
  },
] as const;

const capabilities = [
  "META & INSTAGRAM ADS",
  "REELS PRODUCTION",
  "SOCIAL MEDIA MANAGEMENT",
  "CUSTOM WEBSITES",
  "E-COMMERCE STORES",
  "TECHNICAL & LOCAL SEO",
  "GOOGLE BUSINESS PROFILE",
  "WHATSAPP CHATBOTS",
  "AI AGENTS & WORKFLOWS",
  "BRANDING & DESIGN",
] as const;

const industries = [
  "Fashion & E-Commerce",
  "Restaurants & Nightlife",
  "Travel & Hospitality",
  "Construction & Real Estate",
  "Manufacturing & FMCG",
  "Automotive",
  "Education",
  "Events & Celebrations",
  "Fitness & Wellness",
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORU BOX by BUILDICY — Creative Marketing · Web · AI Automation" },
      {
        name: "description",
        content:
          "ORU BOX by BUILDICY is a creative digital marketing, web development & AI automation agency helping brands rank on Google and grow with Meta Ads, Reels & chatbots.",
      },
      { name: "keywords", content: SEO_KEYWORDS },
      { name: "author", content: "ORU BOX by BUILDICY" },
      { name: "publisher", content: "BUILDICY" },
      { name: "category", content: "Digital Marketing, Web Development & AI Automation" },
      { name: "coverage", content: "India, Worldwide" },
      { name: "distribution", content: "global" },
      { name: "rating", content: "general" },
      { name: "geo.region", content: "IN" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        property: "og:title",
        content: "ORU BOX by BUILDICY — Creative Marketing, Web Development & AI Automation",
      },
      {
        property: "og:description",
        content:
          "Make your business impossible to ignore. High-converting websites, viral Instagram Reels, Meta Ads, local SEO, and AI chatbots built for real growth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ORU BOX by BUILDICY" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:secure_url", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "ORU BOX by BUILDICY — Creative Marketing, Web & AI Automation",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "ORU BOX by BUILDICY — Creative Marketing · Web · AI Automation",
      },
      {
        name: "twitter:description",
        content:
          "Creative digital marketing, custom websites, Reels production, SEO, and AI automation for brands ready to stand out.",
      },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      {
        name: "twitter:image:alt",
        content: "ORU BOX by BUILDICY — Make your business impossible to ignore",
      },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en-IN", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Organization", "ProfessionalService"],
              "@id": `${SITE_URL}/#organization`,
              name: "ORU BOX by BUILDICY",
              alternateName: ["ORU BOX", "BUILDICY"],
              url: `${SITE_URL}/`,
              description:
                "Creative digital marketing, Meta Ads, Instagram Reels production, custom web development, e-commerce, SEO, and AI automation agency.",
              telephone: "+91-91508-90205",
              image: `${SITE_URL}/og-image.png`,
              logo: `${SITE_URL}/icon-512.png`,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-91508-90205",
                contactType: "sales",
                areaServed: "IN",
                availableLanguage: ["English", "Tamil", "Hindi"],
              },
              sameAs: [
                "https://www.instagram.com/chiclovefashion_official__clf/",
                "https://www.instagram.com/lotusgrandprojects/",
                "https://www.instagram.com/brindhavan_vidhyalaya/",
                "https://www.instagram.com/ajmall_official/",
              ],
              areaServed: [
                { "@type": "Country", name: "India" },
                { "@type": "Place", name: "Worldwide" },
              ],
              knowsAbout: [
                "Digital Marketing",
                "Meta Ads",
                "Instagram Reels Production",
                "Social Media Management",
                "Web Development",
                "E-Commerce Websites",
                "Search Engine Optimization",
                "Local SEO",
                "Google Business Profile Optimization",
                "AI Automation",
                "WhatsApp Chatbots",
                "AI Agents",
                "Lead Generation",
                "Brand Strategy",
              ],
              priceRange: "₹₹",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital Marketing, Web Development & AI Automation Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Digital Marketing & Performance Campaigns",
                      description:
                        "Meta Ads, Facebook & Instagram campaigns, boosting, audience targeting, and measurable lead generation.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Instagram Reels Production & Social Media Management",
                      description:
                        "End-to-end Reels shooting, high-retention editing, copywriting, scheduling, and full page management.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Custom Web Development & E-Commerce",
                      description:
                        "Mobile-first custom business websites, fast e-commerce stores, and conversion-focused landing pages.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Technical & Local SEO",
                      description:
                        "On-page keywords, Core Web Vitals speed optimization, Google Business Profile setup, schema markup, and blog content.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "AI Automation & WhatsApp Chatbots",
                      description:
                        "24/7 FAQ bots, WhatsApp lead-capture chatbots, AI agents, and intelligent business workflows.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Branding & Creative Direction",
                      description:
                        "Visual identity kits, bold editorial design systems, and campaign creative crafted to stop the scroll.",
                    },
                  },
                ],
              },
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: "ORU BOX by BUILDICY",
              description: "Creative Marketing · Web · AI Automation",
              inLanguage: "en-IN",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: "ORU BOX by BUILDICY — Creative Marketing · Web · AI Automation",
              description:
                "Creative digital marketing, custom websites, e-commerce, Instagram Reels, SEO, and AI automation built to turn attention into growth.",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#organization` },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: `${SITE_URL}/og-image.png`,
                width: 1200,
                height: 630,
              },
              inLanguage: "en-IN",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Client Work", item: `${SITE_URL}/#work` },
                { "@type": "ListItem", position: 3, name: "Reels", item: `${SITE_URL}/#reels` },
                { "@type": "ListItem", position: 4, name: "Services", item: `${SITE_URL}/#services` },
                { "@type": "ListItem", position: 5, name: "Packages", item: `${SITE_URL}/#packages` },
                { "@type": "ListItem", position: 6, name: "FAQ", item: `${SITE_URL}/#faq` },
              ],
            },
            {
              "@type": "ItemList",
              name: "Live Client Websites Built by ORU BOX by BUILDICY",
              itemListElement: websites.map((site, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: `${site.name} — ${site.kind}`,
                url: site.url,
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a,
                },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function JellyText({ text, highlight = false }: { text: string; highlight?: boolean }) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [dragState, setDragState] = useState<{ key: string; dx: number; dy: number } | null>(null);
  const originRef = useRef<{ x: number; y: number } | null>(null);

  const words = text.split(" ");

  return (
    <span className={highlight ? "hero-title__accent" : undefined}>
      {words.map((word, wIdx) => (
        <span key={`${wIdx}-${word}`}>
          <span className="jelly-word">
            {word.split("").map((char, cIdx) => {
              const key = `${wIdx}-${cIdx}-${char}`;
              const isDragging = dragState?.key === key;
              const sx = isDragging ? Math.min(1.65, Math.max(0.7, 1 + Math.abs(dragState.dx) / 42)) : 1;
              const sy = isDragging ? Math.min(1.65, Math.max(0.65, 1 + Math.abs(dragState.dy) / 42 - Math.abs(dragState.dx) / 140)) : 1;
              const tx = isDragging ? dragState.dx * 0.35 : 0;
              const ty = isDragging ? dragState.dy * 0.35 : 0;

              return (
                <span
                  key={key}
                  className={activeKey === key ? "jelly-char jelly-char--boing" : "jelly-char"}
                  style={
                    isDragging
                      ? {
                          transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${sx.toFixed(2)}, ${sy.toFixed(2)})`,
                          transition: "none",
                        }
                      : undefined
                  }
                  onPointerEnter={() => {
                    setActiveKey(null);
                    requestAnimationFrame(() => setActiveKey(key));
                  }}
                  onAnimationEnd={() => {
                    if (activeKey === key) setActiveKey(null);
                  }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    originRef.current = { x: e.clientX, y: e.clientY };
                    setDragState({ key, dx: 0, dy: 0 });
                  }}
                  onPointerMove={(e) => {
                    if (!originRef.current || dragState?.key !== key) return;
                    setDragState({
                      key,
                      dx: Math.max(-45, Math.min(45, e.clientX - originRef.current.x)),
                      dy: Math.max(-45, Math.min(45, e.clientY - originRef.current.y)),
                    });
                  }}
                  onPointerUp={() => {
                    originRef.current = null;
                    setDragState(null);
                    setActiveKey(key);
                  }}
                  onPointerCancel={() => {
                    originRef.current = null;
                    setDragState(null);
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wIdx < words.length - 1 && <span className="jelly-space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

const SECTION_IDS = ["top", "work", "reels", "about", "services", "packages", "faq", "final-cta"] as const;

const RAIL_ITEMS = [
  { id: "top", label: "TOP" },
  { id: "work", label: "WORK" },
  { id: "reels", label: "REELS" },
  { id: "about", label: "ABOUT" },
  { id: "services", label: "SERVICES" },
  { id: "packages", label: "PACKAGES" },
  { id: "faq", label: "FAQ" },
  { id: "final-cta", label: "CONTACT" },
] as const;

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const christmasMode = useChristmasMode();
  const { scrolled, activeSection } = useScrollPhysics(SECTION_IDS);
  const logoIconSrc = christmasMode ? "/images/oru-box-icon-xmas.webp" : "/images/oru-box-icon.webp";
  const logoWordmarkSrc = christmasMode ? "/images/oru-box-wordmark-xmas.webp" : "/images/oru-box-wordmark.webp";
  const logoIconSize = christmasMode ? { width: 220, height: 280 } : { width: 155, height: 240 };
  const logoWordmarkSize = christmasMode ? { width: 520, height: 159 } : { width: 420, height: 126 };
  const [playingReel, setPlayingReel] = useState<string | null>(null);
  const [unmutedReel, setUnmutedReel] = useState<string | null>(null);
  const [introSlide, setIntroSlide] = useState(0);
  const [introPaused, setIntroPaused] = useState(false);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const introSectionRef = useRef<HTMLElement | null>(null);
  const introTouchX = useRef<number | null>(null);
  const reelsSectionRef = useRef<HTMLElement | null>(null);
  const [adminProjects, setAdminProjects] = useState<AdminProject[]>([]);
  const [adminReels, setAdminReels] = useState<AdminReel[]>([]);

  // Lightweight REST fetch avoids pulling ~57 KiB of @supabase/supabase-js into the public home bundle
  useEffect(() => {
    fetchPublicTable<AdminProject>("admin_projects").then(setAdminProjects).catch(() => {});
    fetchPublicTable<AdminReel>("admin_reels").then(setAdminReels).catch(() => {});
  }, []);

  const allWebsites = [
    ...websites.map((s) => ({ ...s })),
    ...adminProjects.map((p) => ({ number: p.number, name: p.name, kind: p.kind, url: p.url, image: p.image, color: p.color, alt: p.name })),
  ];

  const allReels = [
    ...reels.map((r) => ({ ...r })),
    ...adminReels.map((r) => ({ id: r.id, creator: r.creator, title: r.title, category: r.category, cover: r.cover, video: r.video })),
  ];

  useEffect(() => {
    const getUnrevealed = () =>
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed="true"])');

    const revealInView = () => {
      const vh = window.innerHeight || 900;
      getUnrevealed().forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Reveal anything intersecting or already scrolled above the fold
        if (rect.top < vh + 120) {
          el.setAttribute("data-revealed", "true");
        }
      });
    };

    const targets = getUnrevealed();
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

    // Immediate check + passive scroll fallback so anchor jumps & fast scrolls never leave sections blank
    const rafId = requestAnimationFrame(revealInView);
    window.addEventListener("scroll", revealInView, { passive: true });
    window.addEventListener("resize", revealInView, { passive: true });

    // Safety fallback: ensure all cards are revealed even if an observer tick is throttled
    const safetyTimer = window.setTimeout(revealInView, 600);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", revealInView);
      window.removeEventListener("resize", revealInView);
      observer.disconnect();
    };
  }, [adminProjects, adminReels]);

  // Keep hero background video playing immediately when visible (respects Data Saver / reduced motion)
  useEffect(() => {
    const hero = heroSectionRef.current;
    const video = heroVideoRef.current;
    if (!hero || !video || typeof IntersectionObserver === "undefined") return;

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (conn?.saveData || reduce) return;

    const ensureHeroVideo = () => {
      const deferred = video.dataset["src"];
      if (deferred && !video.src) {
        video.src = deferred;
        video.load();
      }
    };

    ensureHeroVideo();
    video.play().catch(() => {});

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          ensureHeroVideo();
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Lazy-load reel videos only when approaching viewport, and play/pause automatically
  useEffect(() => {
    const section = reelsSectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const videos = section.querySelectorAll<HTMLVideoElement>("video[data-reel-video]");
    if (!videos.length) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const video = entry.target as HTMLVideoElement;
          const deferredSrc = video.dataset["src"];
          if (deferredSrc && !video.src) {
            video.src = deferredSrc;
            video.load();
          }
          loadObserver.unobserve(video);
        });
      },
      { rootMargin: "320px 0px" },
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            const deferredSrc = video.dataset["src"];
            if (deferredSrc && !video.src) {
              video.src = deferredSrc;
              video.load();
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 },
    );

    videos.forEach((video) => {
      loadObserver.observe(video);
      playObserver.observe(video);
    });
    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [adminReels]);

  // Zero-re-render intro stretch driven via CSS custom property only when visible
  useEffect(() => {
    const el = introSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let rafId = 0;
    let active = false;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(-1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh));
      el.style.setProperty("--intro-stretch", progress.toFixed(3));
    };

    const onScroll = () => {
      if (!active || rafId) return;
      rafId = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (entries) => {
        active = Boolean(entries[0]?.isIntersecting);
        if (active) onScroll();
      },
      { rootMargin: "160px 0px" },
    );

    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const cycleIntroSlide = (dir = 1) => {
    setIntroSlide((prev) => (prev + dir + introSlides.length) % introSlides.length);
  };

  useEffect(() => {
    if (introPaused) return;
    const id = window.setInterval(() => {
      setIntroSlide((prev) => (prev + 1) % introSlides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [introPaused]);

  useEffect(() => {
    if (scrolled) setMenuOpen(false);
  }, [scrolled]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="page-shell">
      <GrainOverlay />
      {christmasMode && <SnowfallCanvas />}
      <CustomCursor />
      <ScrollRail items={RAIL_ITEMS} activeId={activeSection} />
      <div className="scroll-progress" aria-hidden="true" />
      <header
        className={
          scrolled
            ? "site-header site-header--scrolled"
            : christmasMode
              ? "site-header xmas-header"
              : "site-header"
        }
      >
        {christmasMode && !scrolled && (
          <>
            <HeaderSnowCap />
            <SantaHat className="xmas-header__hat" />
            <CandyHolly className="xmas-header__holly" />
            <StringLights count={14} variant="header" />
          </>
        )}
        <div className="site-header__inner">
          <a className="brand-lockup" href="#top" aria-label="ORU BOX by BUILDICY, back to top">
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

          <nav
            className={menuOpen ? "site-nav site-nav--open" : "site-nav"}
            id="site-navigation"
            aria-label="Main navigation"
          >
            <a href="#services" onClick={closeMenu}>SERVICES</a>
            <a href="#packages" onClick={closeMenu}>PACKAGES</a>
            <a href="#work" onClick={closeMenu}>WORK</a>
            <a href="#reels" onClick={closeMenu}>REELS</a>
            <a href="#about" onClick={closeMenu}>ABOUT</a>
            <a className="nav-cta" href="#final-cta" onClick={closeMenu}>
              LET&apos;S GET LOUD <ArrowUpRight size={17} />
            </a>
          </nav>

          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      <section className={christmasMode ? "hero hero--xmas" : "hero"} id="top" ref={heroSectionRef} aria-labelledby="hero-title">
        <video
          ref={heroVideoRef}
          className="hero-bg-video"
          data-src="/videos/hero-bg-opt.mp4"
          poster="/images/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className={christmasMode ? "hero-bg-scrim hero-bg-scrim--xmas" : "hero-bg-scrim"} aria-hidden="true" />
        {christmasMode && (
          <>
            <img
              src="/images/hero-xmas-frame.webp"
              alt=""
              width={1440}
              height={752}
              className="hero-xmas-frame"
              decoding="async"
              fetchPriority="high"
              aria-hidden="true"
            />
            <div className="hero-xmas-glow hero-xmas-glow--tree" aria-hidden="true" />
            <div className="hero-xmas-glow hero-xmas-glow--lamp" aria-hidden="true" />
            <div className="hero-xmas-snowbank" aria-hidden="true" />
          </>
        )}
        <div className="hero-grid-lines" aria-hidden="true" />
        {!christmasMode && (
          <>
            <div className="ambient-orb ambient-orb--amber" style={{ left: "8%", top: "12%" }} aria-hidden="true" />
            <div className="ambient-orb ambient-orb--acid" style={{ right: "6%", bottom: "6%" }} aria-hidden="true" />
          </>
        )}
        <CursorAura color="amber" />
        <div className="hero-center">
          <div className="hero-copy-block">
            <h1 className={christmasMode ? "hero-title hero-title--xmas" : "hero-title"} id="hero-title" aria-label="We build brands impossible to ignore.">
              <span className="hero-line-wrap">
                <JellyText text="WE BUILD BRANDS" />
                {christmasMode && <SantaHat className="hero-title__santa-hat" />}
              </span>
              <br />
              <JellyText text="IMPOSSIBLE" highlight /> <JellyText text="TO IGNORE." />
            </h1>
            <p className="hero-sub">
              Creative digital marketing &amp; technology built to turn attention into growth.
            </p>
            <div className="hero-actions">
              {christmasMode ? (
                <>
                  <MagneticWrap>
                    <span className="xmas-cta-wrap">
                      <ButtonSnowCap />
                      <a className="button button--xmas-primary" href="#work" data-cursor="VIEW">
                        SEE OUR WORK <ArrowRight size={18} />
                      </a>
                    </span>
                  </MagneticWrap>
                  <MagneticWrap strength={0.2}>
                    <a className="button button--xmas-glass" href="#packages" data-cursor="PRICING">
                      VIEW PACKAGES <ArrowUpRight size={16} />
                    </a>
                  </MagneticWrap>
                </>
              ) : (
                <>
                  <MagneticWrap>
                    <a className="button button--pink" href="#work" data-cursor="VIEW">
                      SEE OUR WORK <ArrowRight size={18} />
                    </a>
                  </MagneticWrap>
                  <MagneticWrap strength={0.2}>
                    <a className="hero-text-cta" href="#packages" data-cursor="PRICING">
                      VIEW PACKAGES <ArrowUpRight size={16} />
                    </a>
                  </MagneticWrap>
                </>
              )}
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#work" aria-label="Scroll to learn more">
          <span className="scroll-cue__line" aria-hidden="true" />
          <span>SCROLL FOR THE GOOD STUFF</span>
        </a>
        <span className="hero-index">INDEPENDENT THINKING. ORU BOX ENERGY.</span>
      </section>

      <section className="work-section" id="work">
        <div className="section-shell">
          <div className="section-heading work-heading">
            <div data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot" /> CLIENT WORK</p>
              <h2>OPEN TABS.<br /><span>REAL WORK.</span></h2>
            </div>
            <p className="section-heading__aside" data-reveal="right">Six live client sites.<br />Go on, have a look.</p>
          </div>

          <div className="website-grid">
            {allWebsites.map((site, index) => {
              const displayNumber = String(index + 1).padStart(2, "0");
              const fallbackShot = `https://s0.wp.com/mshots/v1/${encodeURIComponent(site.url)}?w=780`;
              const imageSrc =
                !site.image || site.image.includes("mini.s-shot.ru") || site.image.includes("thum.io")
                  ? fallbackShot
                  : site.image;
              return (
                <article
                  className="website-card"
                  key={`${displayNumber}-${site.name}-${site.url}`}
                  data-reveal="clip"
                  data-reveal-delay={String(index % 3)}
                >
                  <TiltCard maxTilt={5} cursorLabel="OPEN ↗">
                    <a className={`website-preview website-preview--${site.color}`} href={site.url} target="_blank" rel="noreferrer" aria-label={`Open ${site.name} website`}>
                      <img
                        src={imageSrc}
                        alt={site.alt}
                        width={780}
                        height={487}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (img.dataset.fallbackApplied) {
                            img.style.display = "none";
                            return;
                          }
                          img.dataset.fallbackApplied = "1";
                          img.src = fallbackShot;
                        }}
                      />
                      <span className="website-preview__shine" aria-hidden="true" />
                      <span className="website-preview__corner">CLIENT / {displayNumber}</span>
                      <span className="website-preview__open"><ExternalLink size={20} /></span>
                    </a>
                  </TiltCard>
                  <div className="website-card__caption">
                    <div className="website-card__title-row">
                      <span className="website-card__number">{displayNumber}</span>
                      <h3>{site.name}</h3>
                    </div>
                    <span className="website-card__kind">{site.kind}</span>
                    <a className="live-link" href={site.url} target="_blank" rel="noreferrer" aria-label={`Open ${site.name} live website`} data-cursor="VISIT">
                      LIVE WEBSITE <span className="sr-only">— {site.name}</span> <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="work-footnote" data-reveal>ACTUAL CLIENT SITES. OPEN THE PREVIEW TO STEP INSIDE ↗</p>
        </div>
      </section>

      <section className="reels-section" id="reels" ref={reelsSectionRef}>
        <div className="section-shell">
          <div className="section-heading reels-heading">
            <div data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--ink" /> CLIENT SOCIAL &amp; REELS</p>
              <h2>HIT PLAY.<br /><span>FEEL THE FEED.</span></h2>
            </div>
            <p className="section-heading__aside" data-reveal="right">{allReels.length} real client Reels.<br />All pages handled by us.</p>
          </div>

          <div className="reel-grid">
            {allReels.map((reel, index) => {
              const isPlaying = playingReel === reel.id;
              const isUnmuted = unmutedReel === reel.id;
              return (
                <article
                  className={`reel-card reel-card--${index + 1}`}
                  key={reel.id}
                  data-reveal="clip"
                  data-reveal-delay={String(index % 4)}
                >
                  <TiltCard
                    maxTilt={4}
                    cursorLabel={reel.video ? (isUnmuted ? "MUTE" : "SOUND") : "PLAY"}
                    className="reel-card__visual"
                  >
                    {reel.video ? (
                      <>
                        <video
                          data-reel-video
                          data-src={reel.video}
                          poster={reel.cover}
                          muted={!isUnmuted}
                          loop
                          playsInline
                          preload="none"
                          onClick={() => {
                            if (!isUnmuted) setUnmutedReel(reel.id);
                            else setUnmutedReel(null);
                          }}
                        >
                          <track kind="captions" src="/captions/reel.vtt" srcLang="en" label="English" />
                        </video>
                        <button
                          className={isUnmuted ? "reel-sound reel-sound--active" : "reel-sound"}
                          type="button"
                          onClick={() => setUnmutedReel(isUnmuted ? null : reel.id)}
                          aria-label={isUnmuted ? `Mute ${reel.title}` : `Unmute ${reel.title}`}
                        >
                          {isUnmuted ? <Volume2 size={15} /> : <VolumeX size={15} />}
                        </button>
                        <span className="reel-mark">
                          <span className="reel-mark__dot" aria-hidden="true" />
                          <Instagram size={14} /> REAL REEL
                          {isUnmuted && (
                            <span className="reel-eq" aria-hidden="true"><i /><i /><i /></span>
                          )}
                        </span>
                      </>
                    ) : (
                      <>
                        {!isPlaying && reel.cover && (
                          <img src={reel.cover} alt={`${reel.creator} Instagram Reel cover`} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }} />
                        )}
                        <iframe
                          title={`${reel.title} — Instagram Reel`}
                          src={`https://www.instagram.com/p/${reel.id}/embed/`}
                          allow="autoplay; encrypted-media; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                          scrolling="no"
                          style={{ border: 0, display: "block", width: "100%", height: "100%", position: "relative", zIndex: 0 }}
                        />
                        {!isPlaying && (
                          <button className="reel-play" type="button" onClick={() => setPlayingReel(reel.id)} aria-label={`Play Instagram Reel: ${reel.title}`} style={{ zIndex: 2 }}>
                            <span><Play size={22} fill="currentColor" /></span>
                          </button>
                        )}
                        <span className="reel-mark" style={{ zIndex: 2 }}>
                          <span className="reel-mark__dot" aria-hidden="true" />
                          <Instagram size={14} /> REAL REEL
                        </span>
                      </>
                    )}
                  </TiltCard>
                  <div className="reel-card__caption">
                    <p className="reel-card__creator">{reel.creator}<span>{reel.category}</span></p>
                    <h3>{reel.title}</h3>
                    <a href={`https://www.instagram.com/reel/${reel.id}/`} target="_blank" rel="noreferrer" aria-label={`Open ${reel.title} on Instagram`} data-cursor="OPEN ↗">
                      OPEN ON INSTAGRAM <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="profile-row" data-reveal="scale">
            <div className="profile-row__intro">
              <span><Instagram size={13} /> CLIENT PAGES WE HANDLE</span>
              <p>GOOD PEOPLE.<br />GOOD STORIES.</p>
            </div>
            {profiles.map((profile, idx) => (
              <a
                className="profile-card"
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                key={profile.name}
                data-reveal="scale"
                data-reveal-delay={String(idx % 4)}
                data-cursor="FOLLOW"
              >
                <div className="profile-card__top">
                  <span className="profile-card__ig-badge" aria-hidden="true">
                    <Instagram size={18} />
                  </span>
                  <span className="profile-card__number">{profile.index} · {profile.handle}</span>
                </div>
                <span className="profile-card__name">{profile.name}</span>
                <span className="profile-card__link">
                  <Instagram size={13} /> OPEN INSTAGRAM <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        className="intro-section"
        id="about"
        ref={introSectionRef}
        data-cursor="SWIPE"
        onMouseEnter={() => setIntroPaused(true)}
        onMouseLeave={() => setIntroPaused(false)}
        onClick={() => cycleIntroSlide(1)}
        onTouchStart={(e) => {
          introTouchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (introTouchX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? introTouchX.current) - introTouchX.current;
          if (Math.abs(delta) > 36) cycleIntroSlide(delta < 0 ? 1 : -1);
          introTouchX.current = null;
        }}
      >
        <div className="section-shell intro-grid">
          <div className="intro-side" data-reveal="left">
            <p className="eyebrow intro-label"><span className="eyebrow__dot" /> GOOD WORK SHOULD BE HARD TO MISS</p>
            <div className="brand-lockup brand-lockup--intro" onClick={(e) => e.stopPropagation()}>
              <img src={logoIconSrc} alt="ORU BOX logo" width={logoIconSize.width} height={logoIconSize.height} className="brand-lockup__icon" loading="lazy" decoding="async" />
              <div className="brand-lockup__text">
                <img src={logoWordmarkSrc} alt="oru box" width={logoWordmarkSize.width} height={logoWordmarkSize.height} className="brand-lockup__wordmark" loading="lazy" decoding="async" />
                <span className="brand-lockup__by">
                  <span>by</span>
                  <img src="/images/buildicy-logo.webp" alt="BUILDICY" width={64} height={60} className="brand-lockup__by-logo" loading="lazy" decoding="async" />
                  <strong>BUILDICY</strong>
                </span>
              </div>
            </div>
            <div className="intro-controls" aria-label="Story slide indicator">
              <span>0{introSlide + 1} / 0{introSlides.length} · CLICK OR SWIPE</span>
              <div className="intro-dots">
                {introSlides.map((slide, idx) => (
                  <button
                    key={slide.line1}
                    type="button"
                    aria-label={`Show statement ${idx + 1}`}
                    className={idx === introSlide ? "intro-dot intro-dot--active" : "intro-dot"}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIntroSlide(idx);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="intro-main" data-reveal="right">
            <div className="intro-stage" key={introSlide}>
              <h2>
                {introSlides[introSlide].line1}
                <br />
                <span>{introSlides[introSlide].line2}</span>
              </h2>
              <div className="intro-detail">
                <p>{introSlides[introSlide].body}</p>
                <a
                  className="text-link"
                  href="#services"
                  onClick={(e) => e.stopPropagation()}
                >
                  MEET YOUR NEW CREATIVE TEAM <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="ambient-orb ambient-orb--acid" style={{ left: "-6%", top: "14%" }} aria-hidden="true" />
        <div className="ambient-orb ambient-orb--amber" style={{ right: "-5%", bottom: "10%" }} aria-hidden="true" />
        <CursorAura color="acid" />
        <div className="section-shell">
          <div className="section-heading section-heading--light">
            <div data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> SERVICES, WITH A POINT OF VIEW</p>
              <h2>THE RIGHT KIND<br />OF <span>EXTRA.</span></h2>
            </div>
            <p className="section-heading__aside" data-reveal="right">A bit of strategy.<br />A lot of intention.<br />No copy-paste.</p>
          </div>

          <div className="service-grid">
            {services.map(({ number, icon: Icon, title, details, chips, className }, index) => (
              <div key={number} data-reveal="scale" data-reveal-delay={String(index)}>
                <TiltCard maxTilt={6} cursorLabel="EXPLORE" className={`service-card ${className}`}>
                  <div className="service-card__topline"><span>{number} / WHAT WE DO</span><Icon size={28} strokeWidth={1.8} /></div>
                  <h3>{title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                  <p>{details}</p>
                  <div className="service-card__chips">
                    {chips.map((chip) => <span key={chip}>{chip}</span>)}
                  </div>
                  <div className="service-card__arrow" aria-hidden="true"><ArrowUpRight size={21} /></div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="packages-section" id="packages">
        <div className="section-shell">
          <div className="section-heading">
            <div data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> WEB &amp; DIGITAL PACKAGES</p>
              <h2>PICK YOUR<br /><span>GROWTH TIER.</span></h2>
            </div>
            <p className="section-heading__aside" data-reveal="right">Setup + monthly retainer.<br />Custom quotes tailored to your brand.</p>
          </div>

          <div className="package-grid">
            {packages.map((pkg, index) => (
              <article
                className={pkg.featured ? "package-card package-card--featured" : "package-card"}
                key={pkg.name}
                data-reveal="scale"
                data-reveal-delay={String(index)}
                data-cursor="QUOTE"
              >
                <div className="package-card__head">
                  <div className="package-card__topline">
                    <span>{pkg.number} / PACKAGE</span>
                    {"badge" in pkg && pkg.badge && <span className="package-badge">{pkg.badge}</span>}
                  </div>
                  <h3>{pkg.name}</h3>
                  <p className="package-card__tagline">{pkg.tagline}</p>
                </div>

                <div className="package-card__group">
                  <h4>SETUP &amp; LAUNCH</h4>
                  <ul>
                    {pkg.setup.map((item) => (
                      <li key={item}><Check size={14} strokeWidth={2.5} /> <span>{item}</span></li>
                    ))}
                  </ul>
                </div>

                <div className="package-card__group">
                  <h4>MONTHLY RETAINER</h4>
                  <ul>
                    {pkg.monthly.map((item) => (
                      <li key={item}><Check size={14} strokeWidth={2.5} /> <span>{item}</span></li>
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
                    GET QUOTE <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="package-custom" data-reveal="scale">
            <div className="package-custom__copy">
              <span className="package-custom__eyebrow">04 / CUSTOMISED PACKAGE</span>
              <h3>NEED A CUSTOM SCOPE?</h3>
              <p>Mix and match website pages, monthly reels, Meta ads, SEO, and AI automation built specifically for your business goals.</p>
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

      <section className="faq-section" id="faq" aria-labelledby="faq-heading">
        <div className="section-shell">
          <div className="faq-minimal">
            <div className="faq-minimal__intro" data-reveal="left">
              <p className="eyebrow"><span className="eyebrow__dot eyebrow__dot--pink" /> FAQ</p>
              <h2 id="faq-heading">CLEAR<br /><span>ANSWERS.</span></h2>
              <p className="faq-minimal__sub">
                Quick answers on our digital marketing, custom websites, SEO, and AI automation.
              </p>
            </div>

            <div className="faq-list" data-reveal>
              {faqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary className="faq-item__q">
                    <span>{item.q}</span>
                    <span className="faq-item__plus" aria-hidden="true">+</span>
                  </summary>
                  <p className="faq-item__a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="faq-meta-strip" data-reveal>
            <p className="faq-meta-line">
              <strong>Capabilities</strong>
              {capabilities.join(" · ")}
            </p>
            <p className="faq-meta-line">
              <strong>Industries</strong>
              {industries.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      <section className={christmasMode ? "final-cta final-cta--xmas" : "final-cta"} id="final-cta">
        {christmasMode ? (
          <>
            <FooterCornerLights />
            <div className="final-cta__tree-wrap" aria-hidden="true">
              <div className="final-cta__tree-aura" />
              <img
                src="/images/footer-xmas-tree.webp"
                alt=""
                width={599}
                height={660}
                className="final-cta__tree-img"
                loading="lazy"
                decoding="async"
              />
              <span className="final-cta__star-spark" />
            </div>
            <div className="final-cta__floor-glow" aria-hidden="true" />
            <span className="final-cta__flake final-cta__flake--one" aria-hidden="true">❄</span>
            <span className="final-cta__flake final-cta__flake--two" aria-hidden="true">❅</span>
            <span className="final-cta__flake final-cta__flake--three" aria-hidden="true">❄</span>
          </>
        ) : (
          <>
            <div className="ambient-orb ambient-orb--amber" style={{ left: "10%", top: "18%" }} aria-hidden="true" />
            <div className="ambient-orb ambient-orb--acid" style={{ right: "8%", bottom: "8%" }} aria-hidden="true" />
          </>
        )}
        <CursorAura color="amber" />
        <div className="final-cta__inner" data-reveal="scale">
          <p className="eyebrow">
            <span className={christmasMode ? "eyebrow__dot eyebrow__dot--gold" : "eyebrow__dot eyebrow__dot--pink"} /> WORK WITH US
          </p>
          {christmasMode ? (
            <h2 className="final-cta__title--xmas">
              <span className="final-cta__hat-line">
                <SantaHat className="final-cta__santa-hat" />
                LET&apos;S MAKE
              </span>
              <br />
              SOMETHING
              <br />
              <span className="final-cta__accent-xmas">IMPOSSIBLE</span>
              <br />
              TO IGNORE<span className="final-cta__period-xmas">.</span>
            </h2>
          ) : (
            <h2>LET&apos;S MAKE<br />SOMETHING <span>IMPOSSIBLE</span><br />TO IGNORE<span className="final-cta__period">.</span></h2>
          )}
          <div className="final-cta__bottom">
            {christmasMode ? (
              <p className="final-cta__sub-xmas">
                GOT A PROJECT IN MIND?<br />GET A <span className="final-cta__quote-word">QUOTE</span> DIRECTLY.
              </p>
            ) : (
              <p>GOT A PROJECT IN MIND?<br />GET A QUOTE DIRECTLY.</p>
            )}
            <div className="final-cta__actions">
              <MagneticWrap>
                <a
                  className={christmasMode ? "button button--footer-gold" : "button button--pink"}
                  href="tel:+919150890205"
                  data-cursor="CALL"
                >
                  <Phone size={17} /> GET QUOTE · 9150890205 {christmasMode && <ArrowRight size={17} />}
                </a>
              </MagneticWrap>
              <MagneticWrap strength={0.22}>
                <a
                  className={christmasMode ? "button button--footer-whatsapp" : "button button--outline-light"}
                  href="https://wa.me/919150890205"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CHAT"
                >
                  {christmasMode && <MessageCircle size={17} />} WHATSAPP US <ArrowUpRight size={17} />
                </a>
              </MagneticWrap>
            </div>
          </div>
          {!christmasMode && (
            <>
              <span className="final-spark final-spark--one" aria-hidden="true">✳</span>
              <span className="final-spark final-spark--two" aria-hidden="true">✴</span>
            </>
          )}
        </div>
      </section>

      <footer className={christmasMode ? "site-footer site-footer--xmas" : "site-footer"}>
        <a className="brand-lockup brand-lockup--dark brand-lockup--footer" href="#top" aria-label="ORU BOX by BUILDICY, back to top">
          <img src={logoIconSrc} alt="ORU BOX logo" width={logoIconSize.width} height={logoIconSize.height} className="brand-lockup__icon" loading="lazy" decoding="async" />
          <div className="brand-lockup__text">
            <img src={logoWordmarkSrc} alt="oru box" width={logoWordmarkSize.width} height={logoWordmarkSize.height} className="brand-lockup__wordmark" loading="lazy" decoding="async" />
            <span className="brand-lockup__by">
              <span>by</span>
              <img src="/images/buildicy-logo.webp" alt="BUILDICY" width={64} height={60} className="brand-lockup__by-logo" loading="lazy" decoding="async" />
              <strong>BUILDICY</strong>
            </span>
          </div>
        </a>
        <div className="footer-contact">
          <span>WORK WITH US / GET A QUOTE</span>
          <a href="tel:+919150890205">
            <Phone size={13} /> +91 91508 90205
          </a>
        </div>
        <a className="footer-up" href="#top">BACK TO THE TOP <ArrowUpRight size={16} /></a>
      </footer>
    </main>
  );
}
