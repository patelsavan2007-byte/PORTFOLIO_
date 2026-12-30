import { useEffect, useRef, useState } from "react";
import { Hero, About, Experience, Skills } from "./Sections";
import { Work } from "./Work";
import { Contact } from "./Contact";

function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Savan Patel, home">
      <span className="brand-mark">
        S<span>.</span>
      </span>
      <span>
        SAVAN
        <br />
        PATEL
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  function handleKey(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }
  return (
    <header
      className="header wrap"
      onKeyDown={handleKey}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Brand />
      <button
        ref={toggle}
        className="menu"
        aria-expanded={open}
        aria-controls="navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
      </button>
      <nav
        id="navigation"
        aria-label="Main navigation"
        className={open ? "open" : ""}
        onClick={() => setOpen(false)}
      >
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a className="nav-contact" href="#contact">
          Let's talk <span>↗</span>
        </a>
      </nav>
    </header>
  );
}

function useScrollReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05 },
    );
    root.classList.add("js");
    document
      .querySelectorAll(".reveal")
      .forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      root.classList.remove("js");
    };
  }, []);
}

export default function App() {
  useScrollReveal();
  useEffect(() => {
    const section = window.location.hash.slice(1);
    if (section)
      document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer wrap">
        <Brand />
        <p>
          MADE WITH CURIOSITY &amp; CODE <span>✳</span>
        </p>
        <div className="footer-links">
          <a
            href="https://github.com/patelsavan2007-byte"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB ↗
          </a>
          <a
            href="https://www.linkedin.com/in/savan-patel-096a49348/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN ↗
          </a>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
