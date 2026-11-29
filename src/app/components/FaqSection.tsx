import { Plus } from "lucide-react";
import { CONTACT_EMAIL, FAQS } from "../constants";
import styles from "./HomeContent.module.css";

export function FaqSection() {
  return (
    <section
      id="faq"
      className={`${styles.section} ${styles.paper} ${styles.faq}`}
      aria-labelledby="faq-title"
    >
      <div className={`${styles.frame} ${styles.questions}`}>
        <div className={styles.questionsIntro}>
          <h2 id="faq-title" className={styles.title}>Questions</h2>
          <p>
            If your question is not answered here, write to Jenna directly at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
        <div className={styles.accordion}>
          {FAQS.map(({ q, a }, index) => (
            <details key={q} name="mendli-faq" open={index === 0}>
              <summary>
                {q}
                <Plus size={18} strokeWidth={1.6} aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
