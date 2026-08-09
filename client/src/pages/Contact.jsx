import { useState } from "react";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", text: "" });

    try {
      const res = await fetch(
        "https://obupriya-portfolio.onrender.com/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again.",
        );
      }

      setStatus({
        state: "success",
        text: "Message sent — I'll get back to you soon.",
      });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        state: "error",
        text: err.message || "Could not send your message. Please try again.",
      });
    }
  };

  return (
    <>
      <header className="hero contact-hero">
        <div className="hero-eyebrow">Get in touch</div>
        <h1 style={{ fontSize: "clamp(2.6rem, 7vw, 4.5rem)" }}>
          Let's <em>talk</em>.
        </h1>
        <p className="hero-role">
          Send a message directly — it goes straight to my inbox at{" "}
          <span className="company-name">obupriya1101@gmail.com</span>.
        </p>
      </header>

      <section id="contact" className="contact-section">
        <div className="contact-layout">
          <form className="contact-panel contact-form" onSubmit={handleSubmit}>
            <h2>
              Send a <em>message</em>
            </h2>

            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="What would you like to say?"
              />
            </div>

            <button
              type="submit"
              className="btn btn-solid"
              disabled={status.state === "sending"}
            >
              {status.state === "sending" ? "Sending…" : "Send Message"}
            </button>

            {status.text && (
              <p
                className={`form-status ${status.state === "error" ? "error" : "success"}`}
              >
                {status.text}
              </p>
            )}
          </form>

          <div className="contact-panel">
            <h2>
              Other ways to <em>reach me</em>
            </h2>
            <div className="contact-links">
              <a href="mailto:obupriya1101@gmail.com">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
                obupriya1101@gmail.com
              </a>
              <a href="tel:+917904075182">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +91 79040 75182
              </a>
              <a
                href="https://www.linkedin.com/in/obupriya-n-31443a303"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                </svg>
                linkedin.com/in/obupriya-n-31443a303
              </a>
              <a
                href="https://github.com/Obupriya1101"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.78 2.7 1.26 3.36.97.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12c0-6.35-5.15-11.5-11.5-11.5z" />
                </svg>
                github.com/Obupriya1101
              </a>
              <a
                href="https://www.vettriswargroups.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" />
                </svg>
                vettriswargroups.com
              </a>
              <a
                href="https://mahendra.info/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M22 10 12 4 2 10l10 6 10-6z" />
                  <path d="M6 12v6c0 1 3 2 6 2s6-1 6-2v-6" />
                </svg>
                mahendra.info
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
