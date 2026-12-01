import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Fraunces, La_Belle_Aurore } from "next/font/google";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  SERVICE_AREA,
  VIRTUAL_CARE_DESCRIPTION,
  VISIT_STEPS,
} from "../constants";
import { CareRoadmap } from "./CareRoadmap";
import { ConditionPicker } from "./ConditionPicker";
import { FaqSection } from "./FaqSection";
import { ProviderCard } from "./ProviderCard";
import { VisitChart } from "./VisitChart";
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
      "45 minutes, typically monthly. I review your labs, track your progress and adjust your protocol.",
    price: "$150",
    unit: "per session",
  },
  {
    name: "Concierge membership",
    description:
      "Secure messaging between visits, priority scheduling and direct access to me. Required for all clients.",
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
  return (
    <section
      id="visit"
      className={`${styles.section} ${styles.dark}`}
      aria-labelledby="visit-title"
      data-header-theme="dark"
    >
      <div className={`${styles.frame} ${styles.visit}`}>
        <VisitChart />
        <div className={styles.visitNotes}>
          <p>
            The extra time goes to your full health timeline. I review your history,
            your symptoms, how you live and what you want to change. That helps me decide
            which labs are worth ordering.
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
          <p className={styles.eyebrow}>My story</p>
          <h2 className={`${styles.title} ${styles.bioTitle}`}>
            I didn&apos;t come to functional medicine through a textbook.{" "}
            <em>I came to it through my own story.</em>
          </h2>
          <div className={styles.bioStory} data-geo="practitioner-bio">
            <p>
              I trained in conventional medicine and grew up in a family of physicians, so I trusted
              that model completely. Then, years ago, I developed severe brain fog, neuropathy,
              rashes, and other symptoms no one could explain. I saw specialist after specialist
              and received treatments that never touched the root cause.
            </p>
            <p>
              Eventually, I discovered what had been missed all along: significant mold-related
              illness. That moment changed everything. It led me to functional medicine, an approach
              that looks deeper, connects the dots, and asks why symptoms are happening in the first place.
            </p>
            <p>
              I created Mendli because I chose to find purpose in my pain. I wanted to offer the
              kind of care I wish I&apos;d received: thoughtful, thorough, and truly personalized to you.
            </p>
            <p>
              Your body isn&apos;t broken. It&apos;s sending distress signals, trying to show you
              that something is wrong. My job is to figure out what that is.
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
    <section id="how" className={`${styles.section} ${styles.careProcess}`} aria-labelledby="how-title">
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
              I&apos;ll order your labs, review the results with you, and build your care plan.
            </p>
          </div>
          <CareRoadmap />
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
            <h2 id="investigates-title" className={styles.title}>What I <em>investigate</em></h2>
            <p>
              Most patients arrive with symptoms from more than one of these areas.
              I look at how your body&apos;s systems interact, and I do not
              treat each symptom separately.
            </p>
          </div>
          <ConditionPicker />
        </div>
      </section>
      <CareProcess />
      <Pricing />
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
          Schedule your initial assessment with me. You get 90 minutes of real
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
          <a href="#about">About me</a>
          <a href="#investigates">What I investigate</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">Questions</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
        <p>&copy; {new Date().getFullYear()} Mendli Health. {VIRTUAL_CARE_DESCRIPTION}.</p>
      </footer>
    </div>
  );
}
