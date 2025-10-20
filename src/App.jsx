import { useEffect } from "react";
import Parallax from "./Parallax";
import "./index.css";

export default function App() {
  // reveal-on-scroll for sections
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.target.classList.toggle("is-visible", e.isIntersecting)
        );
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* HERO (parallax) */}
      <Parallax />

      {/* ABOUT */}
      <section id="about" className="section about">
        <div className="container">
          <h2>About</h2>
          <div className="card reveal">
            <div>
              <p>
                Soléa showcases destinations with a cinematic parallax hero and
                smooth depth on scroll. This demo recreates the Zhangjiajie vibe
                with layered PNGs and lightweight JS.
              </p>
            </div>
            <div className="media" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <div className="container">
          <h2>Contact</h2>
          <div className="panel reveal">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    let ok = true;

    form.querySelectorAll(".field").forEach((field) => {
      const input = field.querySelector("input, textarea");
      const error = field.querySelector(".error");
      error.textContent = "";

      if (!input.checkValidity()) {
        ok = false;
        if (input.validity.valueMissing)
          error.textContent = "This field is required.";
        else if (input.validity.typeMismatch)
          error.textContent = "Please enter a valid value.";
        else if (input.validity.tooShort)
          error.textContent = `Minimum ${input.minLength} characters.`;
      }
    });

    if (ok) {
      form.reset();
      alert("Validated! (Demo only — not sending anywhere)");
    }
  }

  return (
    <form id="contactForm" noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required minLength={2} />
        <small className="error" aria-live="polite"></small>
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
        <small className="error" aria-live="polite"></small>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          minLength={10}
        ></textarea>
        <small className="error" aria-live="polite"></small>
      </div>

      <button type="submit">Send</button>
      <p className="note">This demo doesn’t send emails—validation only.</p>
    </form>
  );
}
