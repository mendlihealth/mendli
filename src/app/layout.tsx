import type { Metadata } from "next";
import { Cormorant, Hanken_Grotesk } from "next/font/google";
import {
  FAQS,
  PROVIDER_PORTRAIT,
  REVIEWS,
  SERVICE_AREA,
  SITE_URL,
  VIRTUAL_CARE_DESCRIPTION,
  VISIT_STEPS,
} from "./constants";
import "./globals.css";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

/* ─── SEO: Metadata ─── */
const TITLE = "Mendli Health — Jenna Toupin, FNP | Functional Health Care";
const DESCRIPTION =
  `${VIRTUAL_CARE_DESCRIPTION}. Advanced labs, unhurried 60–90 minute visits, and real answers for people tired of being told everything looks normal. Founded by Jenna Toupin, Board-Certified Family Nurse Practitioner.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  /* Core */
  title: {
    default: TITLE,
    template: "%s | Mendli Health",
  },
  description: DESCRIPTION,
  keywords: [
    "functional medicine",
    "functional health",
    "nurse practitioner",
    "virtual healthcare",
    "telehealth",
    "holistic health",
    "advanced lab testing",
    "root cause medicine",
    "gut health",
    "hormone health",
    "thyroid",
    "fatigue",
    "functional health practitioner",
    "Jenna Toupin",
    "Mendli Health",
    "virtual healthcare",
    "concierge medicine",
    "integrative health",
  ],
  authors: [{ name: "Jenna Toupin, FNP", url: SITE_URL }],
  creator: "Mendli Health",

  /* Canonical */
  alternates: {
    canonical: SITE_URL,
  },

  /* Open Graph */
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Mendli Health",
    title: TITLE,
    description:
      `${VIRTUAL_CARE_DESCRIPTION}. Functional health care that listens, investigates, and gets to the root of what's really going on. Advanced labs, unhurried visits, and a provider who actually knows your case.`,
    images: [
      {
        url: "/mendli-logo-t.png",
        width: 819,
        height: 304,
        alt: "Mendli Health",
      },
    ],
  },

  /* Twitter */
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      `${VIRTUAL_CARE_DESCRIPTION}. Functional health care that listens, investigates, and gets to the root of what's really going on.`,
    images: ["/mendli-logo-t.png"],
  },

  /* Robots — allow maximum content extraction for SERP + AI */
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large" as const,
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  /* Other */
  category: "Health",
};

/* ─── SEO: Advanced JSON-LD Structured Data Graph ─── */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    /* ── MedicalClinic — Core Business Entity ── */
    {
      "@type": ["MedicalClinic", "MedicalBusiness", "HealthAndBeautyBusiness"],
      "@id": `${SITE_URL}/#clinic`,
      name: "Mendli Health",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        inLanguage: "en-US",
        url: `${SITE_URL}/mendli-logo-t.png`,
        width: 819,
        height: 304,
        caption: "Mendli Health",
      },
      image: {
        "@id": `${SITE_URL}/#logo`,
      },
      description: DESCRIPTION,
      slogan:
        "Your health, listened to, understood, investigated, answered.",
      medicalSpecialty: [
        "Functional Medicine",
        "Primary Care",
        "Holistic Health",
        "Preventive Medicine",
      ],
      founder: {
        "@id": `${SITE_URL}/#jenna`,
      },
      employees: [
        {
          "@id": `${SITE_URL}/#jenna`,
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
      },
      areaServed: {
        "@type": "State",
        name: SERVICE_AREA,
      },
      priceRange: "$$",
      email: "jenna@mendlihealth.com",
      paymentAccepted: ["Cash", "Credit Card", "Debit Card", "HSA", "FSA"],
      currenciesAccepted: "USD",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
      ],
      healthCondition: [
        { "@type": "MedicalCondition", name: "Hashimoto's Thyroiditis" },
        { "@type": "MedicalCondition", name: "Hypothyroidism" },
        { "@type": "MedicalCondition", name: "Irritable Bowel Syndrome" },
        { "@type": "MedicalCondition", name: "Small Intestinal Bacterial Overgrowth" },
        { "@type": "MedicalCondition", name: "Polycystic Ovary Syndrome" },
        { "@type": "MedicalCondition", name: "Chronic Fatigue Syndrome" },
        { "@type": "MedicalCondition", name: "Autoimmune Disease" },
        { "@type": "MedicalCondition", name: "Hormonal Imbalance" },
        { "@type": "MedicalCondition", name: "Adrenal Fatigue" },
        { "@type": "MedicalCondition", name: "Brain Fog" },
        { "@type": "MedicalCondition", name: "Leaky Gut Syndrome" },
        { "@type": "MedicalCondition", name: "Metabolic Syndrome" },
      ],
      sameAs: [
        "https://www.welli.com/care/provider/1902659063",
      ],
      review: REVIEWS.map(({ name, quote }) => ({
        "@type": "Review",
        author: { "@type": "Person", name },
        reviewBody: quote,
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Mendli Health Services",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Initial Assessment",
            description:
              "90-minute comprehensive intake with advanced functional lab work — a full investigation of your health history, symptoms, and lifestyle.",
            price: "300",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Follow-Up Session",
            description:
              "45-minute structured visit to review labs, track progress, and adjust protocols.",
            price: "150",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Concierge Membership",
            description:
              "Monthly membership including secure messaging between visits, priority scheduling, and direct access to your practitioner.",
            price: "50",
            priceCurrency: "USD",
          },
        ],
      },
      availableService: [
        {
          "@type": "MedicalTherapy",
          name: "Advanced Functional Lab Orders",
          description:
            "Functional panels that go far beyond standard bloodwork — thyroid, hormones, gut markers, metabolic health, inflammatory markers, and more.",
        },
        {
          "@type": "MedicalTherapy",
          name: "Evidence-Based Supplement Protocols",
          description:
            "Supplement recommendations tailored to your labs and symptoms — not guesswork. Only what your body actually needs.",
        },
        {
          "@type": "MedicalTherapy",
          name: "Personalized Care Plans",
          description:
            "Nutrition, lifestyle, supplementation, and follow-up — woven into one cohesive roadmap grounded in your data.",
        },
        {
          "@type": "MedicalTherapy",
          name: "Root-Cause Investigation",
          description:
            "Gut health, hormones, thyroid, adrenals, autoimmunity, chronic fatigue — tracing symptoms back to their origin.",
        },
        {
          "@type": "MedicalTherapy",
          name: "Collaborative Care",
          description:
            "Working alongside existing providers when needed — coordinating, not competing.",
        },
      ],
    },

    /* ── Practitioner — Jenna Toupin ── */
    {
      "@type": ["Person", "MedicalPractitioner"],
      "@id": `${SITE_URL}/#jenna`,
      name: "Jenna Toupin",
      givenName: "Jenna",
      familyName: "Toupin",
      honorificSuffix: "FNP-BC",
      jobTitle: "Board-Certified Family Nurse Practitioner",
      description:
        "Founder of Mendli Health and Board-Certified Family Nurse Practitioner (NPI: 1902659063) with 8+ years of clinical experience, specializing in functional medicine, root-cause health investigation, and advanced diagnostic lab work.",
      identifier: {
        "@type": "PropertyValue",
        propertyID: "NPI",
        name: "National Provider Identifier",
        value: "1902659063",
        url: "https://npiregistry.cms.hhs.gov/provider-view/1902659063",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Professional License",
          name: "Board-Certified Family Nurse Practitioner (FNP-BC)",
        },
      ],
      worksFor: {
        "@id": `${SITE_URL}/#clinic`,
      },
      memberOf: {
        "@type": "MedicalOrganization",
        name: "Welli Provider Network",
        url: "https://www.welli.com",
        description: "Healthcare platform connecting patients with providers through philosophy-of-care matching.",
      },
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}${PROVIDER_PORTRAIT}`,
      },
      knowsAbout: [
        "Functional Medicine",
        "Root Cause Medicine",
        "Thyroid Health",
        "Hashimoto's Thyroiditis",
        "Hypothyroidism",
        "Gut Health",
        "SIBO",
        "Leaky Gut",
        "Hormone Balancing",
        "PCOS",
        "Perimenopause",
        "Estrogen Dominance",
        "Chronic Fatigue Syndrome",
        "Adrenal Dysfunction",
        "Autoimmune Conditions",
        "Brain Fog",
        "Advanced Lab Testing",
        "Preventive Medicine",
        "Metabolic Health",
        "Insulin Resistance",
      ],
      sameAs: [
        "https://npiregistry.cms.hhs.gov/provider-view/1902659063",
        "https://www.welli.com/care/provider/1902659063",
      ],
    },

    /* ── WebSite ── */
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Mendli Health",
      description: DESCRIPTION,
      publisher: {
        "@id": `${SITE_URL}/#clinic`,
      },
      inLanguage: "en-US",
    },

    /* ── WebPage ── */
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: TITLE,
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#clinic`,
      },
      description: DESCRIPTION,
      inLanguage: "en-US",
      significantLink: [
        "https://www.welli.com/care/provider/1902659063",
        "https://npiregistry.cms.hhs.gov/provider-view/1902659063",
      ],
      relatedLink: [
        "https://www.welli.com",
        "https://www.welli.com/care",
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", "[data-geo]", ".hero-center"],
      },
    },

    /* ── SiteNavigationElement — Google sitelinks signals ── */
    {
      "@type": "SiteNavigationElement",
      name: "About Jenna Toupin",
      description: "Board-Certified Family Nurse Practitioner specializing in functional medicine, root-cause investigation, and advanced diagnostic lab work.",
      url: `${SITE_URL}/#about`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Functional Medicine Services",
      description: "Advanced lab testing, root-cause investigation, personalized care plans, and evidence-based supplement protocols.",
      url: `${SITE_URL}/#what`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Pricing & Plans",
      description: "Transparent pricing for initial assessments ($300), follow-ups ($150), and concierge membership ($50/month).",
      url: `${SITE_URL}/#pricing`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "FAQ",
      description: "Common questions about functional medicine, virtual care, lab testing, insurance, and how Mendli Health works.",
      url: `${SITE_URL}/#faq`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Book a Consultation",
      description: `Schedule a 90-minute initial assessment with Jenna Toupin, FNP-BC. Virtual visits across ${SERVICE_AREA}.`,
      url: `${SITE_URL}/#book`,
    },

    /* ── FAQPage ── */
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },

    /* ── HowTo — Getting Started ── */
    {
      "@type": "HowTo",
      "@id": `${SITE_URL}/#howto`,
      name: "How to Get Started with Functional Medicine at Mendli Health",
      description: "What happens after you book your first visit with Mendli Health.",
      step: VISIT_STEPS.map(({ title, description }, index) => ({
        "@type": "HowToStep",
        name: title,
        text: description,
        position: index + 1,
      })),
    },

    /* ── BreadcrumbList — Site navigation ── */
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Jenna Toupin",
          item: `${SITE_URL}/#about`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Services",
          item: `${SITE_URL}/#what`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Approach",
          item: `${SITE_URL}/#how`,
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Pricing",
          item: `${SITE_URL}/#pricing`,
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "FAQ",
          item: `${SITE_URL}/#faq`,
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${hanken.variable}`}>
      <head>
        {/* Identity: link rel=me — cross-site identity verification */}
        <link rel="me" href="https://www.welli.com/care/provider/1902659063" />
        {/* Performance: preconnect to Google Fonts CDN */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://www.welli.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
