"use client";

import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
}

export function Modal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  isDestructive = false,
}: ModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-card border-2 border-white/20 p-6 shadow-none animate-in fade-in zoom-in duration-200">
        <div className="space-y-4">
          <header className="border-b border-dashed border-white/20 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="text-white/40 font-mono">[!]</span> {title}
            </h2>
          </header>

          <div className="py-2">
            <p className="text-xs font-mono leading-relaxed text-muted-foreground uppercase">
              {message}
            </p>
          </div>

          <footer className="flex gap-4 pt-4">
            <button
              onClick={onClose}
              className="flex-1 py-2 px-4 border border-white/20 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
            >
              {cancelLabel}
            </button>
            <button
              onClick={onConfirm}
              className={`flex-1 py-2 px-4 font-bold uppercase text-[10px] tracking-widest transition-colors ${
                isDestructive
                  ? "bg-error text-white hover:bg-error/80"
                  : "bg-white text-black hover:bg-white/90"
              }`}
            >
              {confirmLabel}
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
