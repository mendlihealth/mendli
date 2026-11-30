"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { SERVICES } from "../constants";
import styles from "./HomeContent.module.css";

const careProviders = [
  { label: "Primary care doctor", x: 28, y: 10 },
  { label: "Endocrinologist", x: 73, y: 28 },
  { label: "Gastroenterologist", x: 50, y: 45 },
  { label: "Rheumatologist", x: 29, y: 63 },
  { label: "Neurologist", x: 69, y: 81 },
];
const connections = [0, 2, 4, 1, 3, 0, 4, 3, 2, 1]
  .map(index => `${careProviders[index].x},${careProviders[index].y}`)
  .join(" ");

function CareDiagram() {
  const diagramRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.45) return;
      diagram.dataset.motion = "playing";
      observer.disconnect();
    }, { threshold: 0.45 });

    diagram.dataset.motion = "ready";
    observer.observe(diagram);
    return () => {
      observer.disconnect();
      delete diagram.dataset.motion;
    };
  }, []);

  return (
    <figure ref={diagramRef} className={styles.careDiagram} aria-label="Care team comparison">
      <div className={styles.careDiagramPanel}>
        <p>Typical care</p>
        <div className={styles.careDiagramPlot}>
          <svg
            className={styles.careConnections}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline points={connections} vectorEffect="non-scaling-stroke" />
          </svg>
          {careProviders.map(({ label, x, y }) => (
            <div
              key={label}
              className={styles.careProvider}
              style={{ "--node-x": `${x}%`, "--node-y": `${y}%` } as CSSProperties}
            >
              <span className={styles.careProviderLabel}>{label}</span>
              <span className={styles.careProviderDot} aria-hidden="true" />
              <span className={styles.careMovingDot} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <div className={`${styles.careDiagramPanel} ${styles.careWithJenna}`}>
        <p>With me</p>
        <div className={styles.careDiagramPlot}>
          <div className={styles.jennaNode}><span>Me</span></div>
        </div>
      </div>
    </figure>
  );
}

export function CareRoadmap() {
  const listRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const steps = [...list.querySelectorAll<HTMLElement>("[data-roadmap-step]")];
    const dots = [...list.querySelectorAll<HTMLElement>("[data-roadmap-dot]")];
    let frame = 0;
    let progress = 0;
    let reached = 0;

    const update = () => {
      frame = 0;
      const { top, height } = list.getBoundingClientRect();
      if (!height) return;

      // Keep completed steps visible while scrolling back up or resizing.
      const dotPosition = (dot: HTMLElement) => {
        const bounds = dot.getBoundingClientRect();
        return (bounds.top + bounds.height / 2 - top) / height;
      };
      const previousDot = reached ? dotPosition(dots[reached - 1]) : 0;
      const viewportProgress = (window.innerHeight * 0.87 - top) / height;
      progress = Math.min(1, Math.max(progress, previousDot, viewportProgress));
      list.style.setProperty("--roadmap-progress", String(progress));

      let delay = 0;
      while (reached < dots.length && dotPosition(dots[reached]) <= progress) {
        const step = steps[reached];
        step.style.setProperty("--roadmap-delay", `${delay}ms`);
        step.dataset.reached = "true";
        reached++;
        delay += 75;
      }
    };

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    list.dataset.animated = "true";
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
      delete list.dataset.animated;
      list.style.removeProperty("--roadmap-progress");
      steps.forEach(step => {
        delete step.dataset.reached;
        step.style.removeProperty("--roadmap-delay");
      });
    };
  }, []);

  return (
    <>
      <CareDiagram />
      <dl ref={listRef} className={styles.servicesList}>
        {SERVICES.map(({ title, description }) => (
          <div className={styles.roadmapStep} key={title} data-roadmap-step>
            <dt>
              <span className={styles.roadmapDot} aria-hidden="true" data-roadmap-dot />
              <span className={styles.roadmapCopy}>{title}</span>
            </dt>
            <dd className={styles.roadmapCopy}>{description}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
