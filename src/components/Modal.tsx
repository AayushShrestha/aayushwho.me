"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Native <dialog>: focus is trapped and Escape closes it. A bottom sheet on
 * phones (no full-screen interstitials), centred on larger screens.
 */
export default function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-0 mt-auto w-full max-w-none max-h-[92dvh] overflow-y-auto bg-paper text-ink rounded-t-2xl p-0 backdrop:bg-ink/60 sm:m-auto sm:max-w-lg sm:rounded-2xl"
    >
      <div className="relative p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-ink-soft hover:bg-paper-deep hover:text-ink text-2xl leading-none"
        >
          ×
        </button>
        {children}
      </div>
    </dialog>
  );
}
