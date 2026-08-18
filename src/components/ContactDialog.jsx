import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "../config/site.js";

// No backend here — submitting opens the visitor's email client with the
// message pre-filled via a mailto: link. If you'd rather collect messages
// without a backend of your own, swap handleSubmit's body for a POST to a
// service like Formspree or EmailJS (both have free tiers and a single
// fetch call is enough to wire in).
function buildMailto({ name, email, message }) {
  const subject = `Portfolio contact from ${name || "your site"}`;
  const body = `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Dialog({ onClose }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const firstFieldRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    window.location.href = buildMailto(form);
    onClose();
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-ink/40 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      onMouseDown={handleBackdropClick}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        className="glass w-full max-w-md rounded-2xl p-6 sm:p-7 animate-[scaleIn_0.2s_ease-out]"
      >
        <div className="flex items-start justify-between mb-1">
          <h2 id="contact-dialog-title" className="font-display font-semibold text-2xl">
            Send a message
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-muted hover:text-ink transition-colors text-xl leading-none p-1 -mt-1 -mr-1"
          >
            ×
          </button>
        </div>
        <p className="font-sans text-sm text-muted mb-6">
          Opens your email client with this pre-filled — nothing is sent from here directly.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="contact-name" className="font-mono text-xs text-muted uppercase tracking-wide">
              Name
            </label>
            <input
              ref={firstFieldRef}
              id="contact-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-ink/15 bg-bg/60 px-3.5 py-2.5 font-sans text-sm outline-none focus:border-accent transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="font-mono text-xs text-muted uppercase tracking-wide">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-ink/15 bg-bg/60 px-3.5 py-2.5 font-sans text-sm outline-none focus:border-accent transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="font-mono text-xs text-muted uppercase tracking-wide">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-ink/15 bg-bg/60 px-3.5 py-2.5 font-sans text-sm outline-none focus:border-accent transition-colors resize-none"
              placeholder="What's up?"
            />
          </div>

          <button
            type="submit"
            className="mt-2 font-sans text-sm bg-ink text-bg rounded-full px-5 py-2.5 hover:bg-accent transition-colors"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

/**
 * Renders its children as the trigger button/link — pass the same
 * className you'd give an <a>, e.g.:
 *   <ContactDialog className="...">Get in touch</ContactDialog>
 */
export default function ContactDialog({ className = "", children }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && createPortal(<Dialog onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
