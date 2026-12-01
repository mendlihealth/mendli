"use client";

import { useId, useState } from "react";
import { CONDITIONS } from "../constants";
import styles from "./HomeContent.module.css";

export function ConditionPicker() {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const condition = CONDITIONS[selected];

  return (
    <div className={styles.conditions}>
      <div className={styles.conditionChoices} role="group" aria-label="Choose an area">
        {CONDITIONS.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === selected}
            aria-controls={panelId}
            onClick={() => setSelected(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <article id={panelId} className={styles.condition} aria-labelledby={`${panelId}-title`}>
        <div>
          <h3 id={`${panelId}-title`} aria-live="polite">{condition.name}</h3>
          {condition.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        {condition.signs.length > 0 && (
          <div>
            <p className={styles.handwritten}>does this sound familiar?</p>
            <ul role="list">
              {condition.signs.map((sign) => <li key={sign}>{sign}</li>)}
            </ul>
          </div>
        )}
      </article>
    </div>
  );
}
