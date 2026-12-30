import { useRef, useState } from "react";

const email = "patelsavan2007@gmail.com";

export function Contact() {
  const dialog = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const sending = status === "sending";

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(12000),
      });
      const result = await response.json();
      if (response.status === 201 && result.saved) {
        form.reset();
        setStatus("sent");
      } else {
        setError(
          result.error ||
            "Could not save your message. Please try again or email me directly.",
        );
        setStatus("idle");
      }
    } catch {
      setError(
        "I couldn’t confirm receipt. Please check your connection or email me directly.",
      );
      setStatus("idle");
    }
  }

  function openForm() {
    if (status === "sent") setStatus("idle");
    dialog.current.showModal();
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-inner">
        <div className="contact-orbit" aria-hidden="true">
          ✳
        </div>
        <div className="reveal">
          <span className="kicker">
            <span>05</span> / WHAT'S NEXT?
          </span>
          <h2>
            Have an idea?
            <br />
            <em>Let's make it</em>
            <br />
            happen<span className="period">.</span>
          </h2>
          <p>
            I'm looking for internships in AI, machine learning and data
            science. I'd also love to hear about a project we could build
            together.
          </p>
          <button
            className="button button-dark"
            onClick={openForm}
            aria-haspopup="dialog"
          >
            Say hello <span>↗</span>
          </button>
          <a className="contact-email" href={"mailto:" + email}>
            {email}
          </a>
        </div>
      </div>
      <dialog
        className="contact-dialog"
        ref={dialog}
        aria-labelledby="dialog-title"
      >
        <button
          className="close"
          aria-label="Close contact form"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <span className="kicker">
          <span>✳</span> / CONTACT SAVAN
        </span>
        <h2 id="dialog-title" aria-live="polite">
          {status === "sent" ? "Message received" : "Say hello"}
          <span className="period">.</span>
        </h2>
        {status === "sent" ? (
          <>
            <p>Thanks for reaching out. Your message is in my inbox.</p>
            <button
              className="button button-lime"
              onClick={() => dialog.current.close()}
            >
              Done <span>✓</span>
            </button>
          </>
        ) : (
          <form onSubmit={submit}>
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                pattern=".*\S.*"
                title="Please enter your name"
                readOnly={sending}
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                maxLength={254}
                readOnly={sending}
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="5"
                required
                maxLength={3000}
                readOnly={sending}
              />
            </label>
            {error && <p role="alert">{error}</p>}
            <div className="form-actions">
              <button
                disabled={sending}
                className="button button-lime"
                type="submit"
              >
                {sending ? "Sending…" : "Send message"} <span>↗</span>
              </button>
              <a className="text-link" href={"mailto:" + email}>
                Email me directly
              </a>
            </div>
          </form>
        )}
      </dialog>
    </section>
  );
}
