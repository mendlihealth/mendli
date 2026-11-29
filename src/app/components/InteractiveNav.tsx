"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BOOKING_URL } from "../constants";

const SECTIONS = [
  { id: "about", link: "about" },
  { id: "investigates", link: "what" },
  { id: "pricing", link: "pricing" },
  { id: "faq", link: "faq" },
] as const;

function scrollTo(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function InteractiveNav() {
  const navRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const lastY = useRef(0);

  useEffect(() => {
    const darkSections = Array.from(document.querySelectorAll('[data-header-theme="dark"]'));
    let frame = 0;

    function handleScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const nav = navRef.current;
        nav?.classList.toggle("s", y > 40);
        nav?.classList.toggle(
          "nav-hidden",
          window.innerWidth < 768 && y > lastY.current && y > 100,
        );
        lastY.current = y;

        const dark = darkSections.some((section) => {
          const { top, bottom } = section.getBoundingClientRect();
          return top <= 36 && bottom > 36;
        });
        nav?.classList.toggle("dark-zone", dark);

        let current: string | null = null;
        for (const { id, link } of SECTIONS) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= 200) current = link;
        }
        const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 100;
        setActiveSection(atBottom ? "faq" : current);
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="nav" ref={navRef} aria-label="Main Navigation">
      <div className="nav-inner">
        <a
          href="#"
          className="nav-logo"
          aria-label="Mendli Health Homepage"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Image
            src="/mendli-logo-t.png"
            alt="Mendli Health Logo"
            title="Mendli Health"
            width={120}
            height={36}
            priority
            style={{ objectFit: "contain" }}
          />
        </a>
        <ul className="nav-capsule">
          <li>
            <a
              href="#about"
              className={activeSection === "about" ? "active" : ""}
              title="Learn about Jenna Toupin, FNP"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("about");
              }}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#what"
              className={activeSection === "what" ? "active" : ""}
              title="View our Functional Medicine Services"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("what");
              }}
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#pricing"
              className={activeSection === "pricing" ? "active" : ""}
              title="Consultation and Membership Pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("pricing");
              }}
            >
              Pricing
            </a>
          </li>
          <li>
            <a
              href="#faq"
              className={activeSection === "faq" ? "active" : ""}
              title="Frequently Asked Questions"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("faq");
              }}
            >
              FAQ
            </a>
          </li>
        </ul>
        <div className="nav-right">
          <a
            href={BOOKING_URL}
            className="nav-cta"
            title="Book a Functional Medicine Consultation"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}
