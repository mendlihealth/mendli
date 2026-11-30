import { ArrowRight, CornerLeftUp } from "lucide-react";
import Image from "next/image";
import { Fraunces, La_Belle_Aurore } from "next/font/google";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  REVIEWS,
  SERVICE_AREA,
  SERVICES,
  VIRTUAL_CARE_DESCRIPTION,
  VISIT_STEPS,
} from "../constants";
import { ConditionPicker } from "./ConditionPicker";
import { FaqSection } from "./FaqSection";
import { ProviderCard } from "./ProviderCard";
import styles from "./HomeContent.module.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-home-serif",
  preload: false,
  display: "swap",
});

const laBelleAurore = La_Belle_Aurore({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-home-script",
  preload: false,
  display: "swap",
});

const contentClass = `${styles.content} ${fraunces.variable} ${laBelleAurore.variable}`;

const visitLengths = [
  { label: "Typical conventional visit", minutes: 12 },
  { label: "Mendli initial assessment", minutes: 90 },
  { label: "Mendli follow-up session", minutes: 45 },
];

const fees = [
  {
    name: "Initial assessment",
    description:
      "90 minutes. A comprehensive intake covering your history, symptoms and lifestyle, with functional labs.",
    price: "$300",
  },
  {
    name: "Follow-up session",
    description:
      "45 minutes, typically monthly. Jenna reviews labs, tracks progress and adjusts your protocol.",
    price: "$150",
    unit: "per session",
  },
  {
    name: "Concierge membership",
    description:
      "Secure messaging between visits, priority scheduling and direct access to Jenna. Required for all clients.",
    price: "$50",
    unit: "per month",
  },
];

function BookVisitLink() {
  return (
    <a className={styles.bookLink} href={BOOKING_URL}>
      Book your first visit <ArrowRight size={17} aria-hidden="true" />
    </a>
  );
}

function VisitComparison() {
  const fullLength = visitLengths[1].minutes;
  const typicalVisitEnd = `${(visitLengths[0].minutes / fullLength) * 100}%`;
  return (
    <section
      id="visit"
      className={`${styles.section} ${styles.dark}`}
      aria-labelledby="visit-title"
      data-header-theme="dark"
    >
      <div className={`${styles.frame} ${styles.visit}`}>
        <h2 id="visit-title" className={styles.title}>
          A typical doctor&apos;s visit lasts about 12 minutes.{" "}
          <em>Your first visit with Jenna lasts 90.</em>
        </h2>
        <figure className={styles.chart} aria-label="Visit length comparison">
          {visitLengths.map(({ label, minutes }, index) => (
            <div className={styles.chartRow} key={label}>
              <div className={styles.chartLabel}>
                <span>{label}</span>
                <span>{minutes} min</span>
              </div>
              <div
                className={styles.chartBar}
                aria-hidden="true"
                style={{
                  width: `${(minutes / fullLength) * 100}%`,
                  backgroundSize: `${100 / minutes}% 100%`,
                }}
              >
                {index === 1 && (
                  <span className={styles.chartMarker} style={{ insetInlineStart: typicalVisitEnd }} />
                )}
              </div>
              {index === 1 && (
                <div
                  className={styles.chartNote}
                  aria-hidden="true"
                  style={{ marginInlineStart: typicalVisitEnd }}
                >
                  <CornerLeftUp size={24} strokeWidth={1.6} />
                  <span>a typical visit would end here</span>
                </div>
              )}
            </div>
          ))}
          <figcaption>Each cell is one minute.</figcaption>
        </figure>
        <div className={styles.visitNotes}>
          <p>
            The extra time goes to your full health timeline. Jenna reviews your history,
            your symptoms, how you live and what you want to change, and that review
            decides which labs are worth ordering.
          </p>
          <p>
            Mendli is out of network with insurance plans. Working outside the insurance
            model is what makes a 90-minute visit possible, and it is why every fee is
            published on this page.
          </p>
        </div>
      </div>
    </section>
  );
}

function AboutJenna() {
  return (
    <section
      id="about"
      className={`${styles.section} ${styles.aboutSection}`}
      aria-label="About Jenna Toupin"
    >
      <div className={`${styles.frame} ${styles.about}`}>
        <ProviderCard />
        <div className={styles.bio}>
          <p className={styles.eyebrow}>A note from Jenna</p>
          <h2 className={`${styles.title} ${styles.bioTitle}`}>
            I did not come to functional medicine through a textbook.{" "}
            <em>I came to it through my own story.</em>
          </h2>
          <div className={styles.bioStory} data-geo="practitioner-bio">
            <p>
              I trained in traditional medicine and was raised in a family of physicians,
              and I trusted the conventional model completely. Then, years ago, I began
              experiencing severe brain fog, neuropathy, rashes and other unexplained
              symptoms. I saw specialist after specialist, and I was given treatments that
              never addressed the root cause.
            </p>
            <p>
              Eventually I uncovered what had been missed all along, which was significant
              mold-related illness. That moment changed everything. It led me to functional
              medicine, a way of practicing that looks deeper, connects the dots and asks
              why symptoms are happening in the first place.
            </p>
            <p>
              I created Mendli to offer the kind of care I wish I had received: thoughtful,
              thorough and truly personalized to you.
            </p>
          </div>
          <p className={`${styles.handwritten} ${styles.signature}`}>Jenna</p>
          <ul className={styles.credentials} role="list">
            <li>Board-Certified Family Nurse Practitioner</li>
            <li>More than 8 years of clinical experience</li>
            <li>Trained in primary care</li>
            <li>NPI 1902659063, NPPES verified</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function CareProcess() {
  return (
    <section id="how" className={styles.section} aria-labelledby="how-title">
      <div className={`${styles.frame} ${styles.stack}`}>
        <h2 id="how-title" className={styles.title}>
          What happens <em>after you book</em>
        </h2>
        <ol className={styles.steps} role="list">
          {VISIT_STEPS.map(({ title, description }, index) => (
            <li key={title}>
              <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <div id="what" className={styles.services}>
          <div className={styles.splitHeading}>
            <h3>One practitioner handles all of it</h3>
            <p>
              There are no referral loops and your care is not split between offices.
              Jenna does everything from ordering labs to building your protocol.
            </p>
          </div>
          <dl className={styles.servicesList}>
            {SERVICES.map(({ title, description }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section
      id="pricing"
      className={`${styles.section} ${styles.paper}`}
      aria-labelledby="pricing-title"
    >
      <div className={`${styles.frame} ${styles.pricing}`}>
        <div className={styles.pricingIntro}>
          <h2 id="pricing-title" className={styles.title}>
            Simple, <em>transparent</em> pricing
          </h2>
          <p>
            Mendli is out of network with all insurance plans. After each visit you
            receive a superbill that you can submit to your insurer for possible
            reimbursement, and you can pay with an HSA or FSA card.
          </p>
          <p>
            Every program includes the concierge membership, because functional care
            depends on continuity between appointments.
          </p>
          <BookVisitLink />
        </div>
        <div className={styles.fees}>
          <p className={`${styles.eyebrow} ${styles.feeHeader}`}>
            <span>Mendli Health</span>
            <span>Fee schedule</span>
          </p>
          <ul className={styles.feeRows} role="list">
            {fees.map(({ name, description, price, unit }) => (
              <li key={name}>
                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
                <p className={styles.feeAmount}>
                  {price}{unit && <> <span>{unit}</span></>}
                </p>
              </li>
            ))}
          </ul>
          <p className={styles.feeNote}>HSA and FSA cards accepted. A superbill is provided after each visit.</p>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className={styles.section} aria-labelledby="reviews-title">
      <div className={`${styles.frame} ${styles.stack}`}>
        <h2 id="reviews-title" className={styles.title}>What patients <em>say</em></h2>
        <div className={styles.reviews}>
          {REVIEWS.map(({ quote, name, topic, since }, index) => (
            <figure
              key={name}
              className={index === 0 ? styles.featuredReview : styles.review}
            >
              <blockquote>{quote}</blockquote>
              <figcaption>{name} / {topic} / {since}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeContent() {
  return (
    <div className={contentClass}>
      <VisitComparison />
      <AboutJenna />
      <section
        id="investigates"
        className={`${styles.section} ${styles.paper}`}
        aria-labelledby="investigates-title"
      >
        <div className={`${styles.frame} ${styles.stack}`}>
          <div className={styles.splitHeading}>
            <h2 id="investigates-title" className={styles.title}>What Mendli <em>investigates</em></h2>
            <p>
              Most patients arrive with symptoms from more than one of these areas.
              Jenna looks at how your body&apos;s systems interact, and she does not
              treat each symptom separately.
            </p>
          </div>
          <ConditionPicker />
        </div>
      </section>
      <CareProcess />
      <Pricing />
      <Reviews />
      <FaqSection />
    </div>
  );
}

export function HomeClosing() {
  return (
    <div className={`${contentClass} ${styles.dark} ${styles.closing}`} data-header-theme="dark">
      <section id="book" className={`${styles.frame} ${styles.booking}`} aria-labelledby="booking-title">
        <p className={styles.handwritten}>normal is not the same as well.</p>
        <h2 id="booking-title" className={styles.title}>
          Find out what is <em>actually going on.</em>
        </h2>
        <p className={styles.bookingCopy} data-geo="booking">
          Schedule your initial assessment with Jenna. You get 90 minutes of real
          attention, advanced labs and the beginning of actual answers.
        </p>
        <div className={styles.bookingActions}>
          <BookVisitLink />
          <div>
            <p>$300 / 90 minutes / by video</p>
            <p>Please plan to be in {SERVICE_AREA} for your video visit.</p>
          </div>
        </div>
      </section>
      <footer className={`${styles.frame} ${styles.footer}`}>
        <Image
          src="/mendli-logo-t.png"
          alt="Mendli"
          width={86}
          height={32}
          className={styles.footerLogo}
        />
        <nav aria-label="Footer">
          <a href="#about">Jenna</a>
          <a href="#investigates">What we investigate</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">Questions</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
        <p>&copy; {new Date().getFullYear()} Mendli Health. {VIRTUAL_CARE_DESCRIPTION}.</p>
      </footer>
    </div>
  );
}
