"use client";

import { useEffect } from "react";
import { CheckCircle, XCircle } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type = "success", onClose, duration = 2500 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-3 rounded-full shadow-lg animate-fade-up text-sm whitespace-nowrap"
      style={{
        backgroundColor: type === "success" ? "var(--color-accent)" : "#E53E3E",
        color: "white",
        fontFamily: "var(--font-sans-ko)",
      }}
      role="alert"
    >
      {type === "success" ? <CheckCircle size={16} /> : <XCircle size={16} />}
      {message}
    </div>
  );
}
