"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { CONTACT_EMAIL, FAQS } from "../constants";
import styles from "./HomeContent.module.css";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={styles.faq}
      aria-labelledby="faq-title"
    >
      <div className={styles.frame}>
        <h2 id="faq-title" className={`${styles.title} ${styles.faqTitle}`}>
          Common <em>Questions</em>
        </h2>
        <div className={styles.accordion}>
          {FAQS.map(({ q, a }, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index + 1}`;

            return (
              <div className={styles.faqRow} data-open={isOpen} key={q}>
                <h3>
                  <button
                    className={styles.faqToggle}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(current => current === index ? null : index)}
                  >
                    <span className={styles.faqNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{q}</span>
                    <span className={styles.faqIcon} aria-hidden="true">
                      <Plus size={20} strokeWidth={1.4} />
                    </span>
                  </button>
                </h3>
                <div className={styles.faqPanel} id={answerId} aria-hidden={!isOpen}>
                  <div className={styles.faqPanelInner}>
                    <p className={styles.faqAnswer}>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className={styles.faqContact}>
          If your question is not answered here, write to Jenna directly at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </section>
  );
}
