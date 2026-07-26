"use client";

import { useChatWidget } from "@/components/ContactModalProvider";

export default function ChatLaunchButton({
  className = "btn btn-primary",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { open } = useChatWidget();
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}
