"use client";

import { useEffect, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactModal({
  isOpen,
  source,
  prefillMessage,
  onClose,
}: {
  isOpen: boolean;
  source: "direct" | "chat";
  prefillMessage: string;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  useEffect(() => {
    if (isOpen) {
      setMessage(prefillMessage);
      setStatus("idle");
      setEmailError("");
    }
  }, [isOpen, prefillMessage]);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError("");
    // ponytail: no /api/contact yet — wire Resend send here when ready
    setStatus("success");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {status === "success" ? (
          <div style={{ alignItems: "center", textAlign: "center", padding: "var(--space-6) var(--space-2)", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--color-accent-2-100)", color: "var(--color-accent-2-700)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21.801 10A10 10 0 1 1 17 3.335" /><path d="m9 11 3 3L22 4" /></svg>
            </div>
            <div className="dialog-title">Message sent</div>
            <div className="dialog-body">Thanks — I&apos;ll get back to you within 2 business days.</div>
            <div className="dialog-actions" style={{ justifyContent: "center", width: "100%" }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>Done</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div className="dialog-title">Get in touch</div>
              {source === "chat" && <span className="tag tag-accent-2">Source: chat</span>}
            </div>
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" className="input" placeholder="Jordan Rivera" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="cf-email" style={emailError ? { color: "oklch(42% 0.15 27)" } : undefined}>Email</label>
              <input
                id="cf-email"
                className="input"
                type="email"
                placeholder="jordan@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={emailError ? { borderColor: "oklch(55% 0.16 27)" } : undefined}
                required
              />
              {emailError && <div style={{ fontSize: 11, marginTop: 4, color: "oklch(42% 0.15 27)" }}>{emailError}</div>}
            </div>
            <div className="field">
              <label htmlFor="cf-type">Project type</label>
              <select id="cf-type" className="input" defaultValue="Video scripts">
                <option>Video scripts</option>
                <option>Travel content</option>
                <option>SEO articles</option>
                <option>Something else</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="cf-budget">Budget range (optional)</label>
              <select id="cf-budget" className="input" defaultValue="Not sure yet">
                <option>Not sure yet</option>
                <option>Under $2k</option>
                <option>$2k–$5k</option>
                <option>$5k+</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" className="input" rows={3} placeholder="Tell me a bit about your project…" value={message} onChange={(e) => setMessage(e.target.value)} required />
            </div>
            <div className="dialog-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">Send message</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
