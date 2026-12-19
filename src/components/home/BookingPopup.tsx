"use client";

import { useEffect, useRef, useState } from "react";
import { TimePicker } from "@/components/home/TimePicker";
import { CAL_POPUP_NAMESPACE } from "@/lib/cal";

/**
 * The booking box in a window over the page, opened by any button carrying
 * BOOKING_BUTTON_ATTRIBUTES (Bart, 19 Dec: the same box as on /book). Nothing
 * is requested from Cal.com before the first press. Closing only hides it, so
 * a half-filled form is still there when he opens it again.
 */
export function BookingPopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("[data-book-call]")) return;
      setOpened(true);
      if (dialog.current && !dialog.current.open) {
        dialog.current.showModal();
        // Focus the window, not its close button, which would show a ring.
        dialog.current.focus();
        document.documentElement.style.overflow = "hidden";
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-label="Book your Restart Audit"
      onClose={() => {
        document.documentElement.style.overflow = "";
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-white text-bleu-nuit outline-none backdrop:bg-bleu-nuit/80 md:m-auto md:h-fit md:max-h-[calc(100dvh-3rem)] md:w-[calc(100%-3rem)] md:max-w-[880px] md:border-2 md:border-white md:shadow-brutal-md"
    >
      <div className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 bg-bleu-nuit pl-4 pr-1 text-white md:pl-8 md:pr-5">
        <p className="font-bold">30-minute video call with Bart</p>
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center hover:text-white/70 focus-visible:outline-2 focus-visible:-outline-offset-4"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M2 2l12 12M14 2L2 14" />
          </svg>
        </button>
      </div>
      {opened && <TimePicker forwardUtm namespace={CAL_POPUP_NAMESPACE} />}
    </dialog>
  );
}
