"use client";

import { useState } from "react";
import { useContactModal, useChatWidget } from "@/components/ContactModalProvider";

type Message = { role: "user" | "assistant"; text: string };

const LEAD_NUDGE_AFTER_TURNS = 2;

export default function ChatWidget() {
  const { isOpen, toggle, close } = useChatWidget();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showNudge, setShowNudge] = useState(false);
  const { open: openContact } = useContactModal();

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const question = input.trim();
    if (!question) return;
    // ponytail: no /api/chat (RAG) yet — echoes a placeholder reply, add real retrieval when pgvector + Claude API are wired
    const nextMessages: Message[] = [
      ...messages,
      { role: "user", text: question },
      { role: "assistant", text: "Chat isn't wired up to my work yet — check back soon, or reach out directly." },
    ];
    setMessages(nextMessages);
    setInput("");
    const turns = nextMessages.filter((m) => m.role === "user").length;
    if (turns >= LEAD_NUDGE_AFTER_TURNS) setShowNudge(true);
  }

  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 40 }}>
      {isOpen && (
        <div
          style={{
            width: "min(340px, calc(100vw - 32px))",
            height: "min(480px, calc(100vh - 120px))",
            borderRadius: "var(--radius-lg)",
            background: "var(--color-bg)",
            boxShadow: "var(--shadow-lg)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            marginBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", padding: "var(--space-3) var(--space-4)", borderBottom: "1px solid var(--color-divider)" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--color-accent-2-200)", color: "var(--color-accent-2-800)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontFamily: "var(--font-heading)" }}>LY</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Chat with my work</div>
              <div style={{ fontSize: 11, opacity: 0.6 }}>Grounded in my portfolio</div>
            </div>
            <button type="button" className="btn btn-ghost btn-icon" style={{ width: 28, height: 28 }} aria-label="Close" onClick={close}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            </button>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {messages.length === 0 && (
              <p style={{ fontSize: 13, opacity: 0.7, margin: 0 }}>Ask about articles, videos, visuals, or case studies in my portfolio.</p>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                style={
                  m.role === "user"
                    ? { alignSelf: "flex-end", background: "var(--color-accent)", color: "var(--color-bg)", padding: "9px 13px", borderRadius: "var(--radius-md)", borderBottomRightRadius: 4, maxWidth: "82%", fontSize: 13 }
                    : { alignSelf: "flex-start", background: "var(--color-surface)", padding: "9px 13px", borderRadius: "var(--radius-md)", borderBottomLeftRadius: 4, maxWidth: "88%", fontSize: 13 }
                }
              >
                {m.text}
              </div>
            ))}

            {showNudge && (
              <div className="card elev-sm" style={{ alignSelf: "stretch", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Want to get in touch?</div>
                <p style={{ margin: 0, fontSize: 12, opacity: 0.75 }}>I&apos;ll carry this conversation over so you don&apos;t have to repeat yourself.</p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ flex: 1, fontSize: 13 }}
                    onClick={() => {
                      const lastQuestion = [...messages].reverse().find((m) => m.role === "user")?.text ?? "";
                      openContact({ source: "chat", prefillMessage: lastQuestion ? `Re: our chat about "${lastQuestion}"` : "" });
                      setShowNudge(false);
                    }}
                  >
                    Yes, let&apos;s talk
                  </button>
                  <button type="button" className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => setShowNudge(false)}>
                    Not now
                  </button>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} style={{ display: "flex", gap: "var(--space-2)", padding: "var(--space-3) var(--space-4)", borderTop: "1px solid var(--color-divider)" }}>
            <input className="input" placeholder="Ask about my work…" style={{ flex: 1 }} value={input} onChange={(e) => setInput(e.target.value)} />
            <button type="submit" className="btn btn-primary btn-icon" style={{ width: 36, height: 36 }} aria-label="Send">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="btn btn-primary btn-icon"
        style={{ width: 56, height: 56, borderRadius: "999px", boxShadow: "var(--shadow-lg)", position: "relative", marginLeft: "auto", display: "flex" }}
        aria-label="Chat with my work"
        onClick={toggle}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
        {!isOpen && <span style={{ position: "absolute", top: 1, right: 1, width: 10, height: 10, borderRadius: "50%", background: "var(--color-accent-2-500)", border: "2px solid var(--color-bg)" }} />}
      </button>
    </div>
  );
}
