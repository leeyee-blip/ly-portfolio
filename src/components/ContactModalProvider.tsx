"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import ContactModal from "@/components/ContactModal";

type ContactSource = "direct" | "chat";

type ContactModalContextValue = {
  open: (opts?: { source?: ContactSource; prefillMessage?: string }) => void;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) throw new Error("useContactModal must be used within ContactModalProvider");
  return ctx;
}

type ChatWidgetContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

const ChatWidgetContext = createContext<ChatWidgetContextValue | null>(null);

export function useChatWidget() {
  const ctx = useContext(ChatWidgetContext);
  if (!ctx) throw new Error("useChatWidget must be used within ContactModalProvider");
  return ctx;
}

export default function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState<ContactSource>("direct");
  const [prefillMessage, setPrefillMessage] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);

  const open: ContactModalContextValue["open"] = (opts) => {
    setSource(opts?.source ?? "direct");
    setPrefillMessage(opts?.prefillMessage ?? "");
    setIsOpen(true);
  };

  return (
    <ContactModalContext.Provider value={{ open }}>
      <ChatWidgetContext.Provider
        value={{
          isOpen: isChatOpen,
          open: () => setIsChatOpen(true),
          close: () => setIsChatOpen(false),
          toggle: () => setIsChatOpen((v) => !v),
        }}
      >
        {children}
      </ChatWidgetContext.Provider>
      <ContactModal
        isOpen={isOpen}
        source={source}
        prefillMessage={prefillMessage}
        onClose={() => setIsOpen(false)}
      />
    </ContactModalContext.Provider>
  );
}
