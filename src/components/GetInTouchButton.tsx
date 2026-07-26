"use client";

import { useContactModal } from "@/components/ContactModalProvider";

export default function GetInTouchButton({
  className = "btn btn-primary",
  children = "Get in touch",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const { open } = useContactModal();
  return (
    <button type="button" className={className} onClick={() => open({ source: "direct" })}>
      {children}
    </button>
  );
}
