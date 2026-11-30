"use client";

import { CornerLeftUp } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./HomeContent.module.css";

const typicalVisit = { label: "Typical conventional visit", minutes: 12 };
const initialVisit = { label: "Mendli initial assessment", minutes: 90 };
const visitLengths = [
  typicalVisit,
  initialVisit,
  { label: "Mendli follow-up session", minutes: 45 },
];
const typicalVisitEnd = `${(typicalVisit.minutes / initialVisit.minutes) * 100}%`;
const fillDuration = 1800;
const visibleThreshold = 0.5;

export function VisitChart() {
  const assessmentBarRef = useRef<HTMLDivElement>(null);
  const [elapsedMinutes, setElapsedMinutes] = useState(initialVisit.minutes);

  useEffect(() => {
    const assessmentBar = assessmentBarRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!assessmentBar || !("IntersectionObserver" in window) || reducedMotion.matches) return;

    let animationFrame = 0;
    let startedAt: number | undefined;

    function fillChart(timestamp: number) {
      startedAt ??= timestamp;
      const progress = Math.min((timestamp - startedAt) / fillDuration, 1);
      setElapsedMinutes(Math.floor(progress * initialVisit.minutes));
      if (progress < 1) animationFrame = requestAnimationFrame(fillChart);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (reducedMotion.matches) return;
      setElapsedMinutes(0);
      if (entry.intersectionRatio < visibleThreshold) return;

      observer.disconnect();
      animationFrame = requestAnimationFrame(fillChart);
    }, { threshold: visibleThreshold });

    function finishForReducedMotion() {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
      setElapsedMinutes(initialVisit.minutes);
    }

    observer.observe(assessmentBar);
    reducedMotion.addEventListener("change", finishForReducedMotion);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
      reducedMotion.removeEventListener("change", finishForReducedMotion);
    };
  }, []);

  return (
    <>
      <h2 id="visit-title" className={styles.title}>
        A typical doctor&apos;s visit lasts about {typicalVisit.minutes} minutes.{" "}
        <em>
          Your first visit with me lasts{" "}
          <span className="sr-only">{initialVisit.minutes} minutes.</span>
          <span aria-hidden="true">
            <span className={styles.visitCounter}>{elapsedMinutes}</span>{"\u00a0"}minutes.
          </span>
        </em>
      </h2>
      <figure
        className={styles.chart}
        aria-label="Visit length comparison"
        style={{ "--typical-visit-end": typicalVisitEnd } as CSSProperties}
      >
        {visitLengths.map(visit => {
          const { label, minutes } = visit;
          const isInitial = visit === initialVisit;
          const filledMinutes = Math.min(elapsedMinutes, minutes);

          return (
            <div className={styles.chartRow} key={label}>
              <div className={styles.chartLabel}>
                <span>{label}</span>
                <span>{minutes} min</span>
              </div>
              <div
                className={isInitial ? `${styles.chartBar} ${styles.assessmentBar}` : styles.chartBar}
                ref={isInitial ? assessmentBarRef : undefined}
                aria-hidden="true"
                style={{
                  width: `${(minutes / initialVisit.minutes) * 100}%`,
                  "--cell-width": `${100 / minutes}%`,
                  "--filled": `${(filledMinutes / minutes) * 100}%`,
                } as CSSProperties}
              >
                {isInitial && filledMinutes > typicalVisit.minutes && (
                  <span className={styles.chartGlow} />
                )}
                <span className={styles.chartFill} />
                {isInitial && <span className={styles.chartMarker} />}
              </div>
              {isInitial && (
                <div className={styles.chartNote} aria-hidden="true">
                  <CornerLeftUp size={24} strokeWidth={1.6} />
                  <span>a typical visit would end here</span>
                </div>
              )}
            </div>
          );
        })}
        <figcaption>Each cell is one minute.</figcaption>
      </figure>
    </>
  );
}
