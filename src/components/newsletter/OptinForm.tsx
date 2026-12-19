"use client";

import { useRef, useState } from "react";
import { Mail, Calendar } from "lucide-react";
import { BUTTON_BASE, BUTTON_SIZE, BUTTON_VARIANT, BUTTON_ICON, ICON_STROKE } from "@/components/ui/buttonStyle";
import { BOOKING_BUTTON_ATTRIBUTES } from "@/lib/cal";
import { usePostHogClient } from "@/lib/posthog-context";
import "./optin-form.css";

/** The /brief form, used site-wide. */
const DEFAULT_KIT_FORM = { id: "10022301", uid: "66c36550de" };

type Status = "idle" | "submitting" | "success" | "error";

type Variant = "light" | "dark";

/** "stacked" (default): underlined field over a full-width button.
 *  "joined": boxed field and button as one unit, side by side from sm up. */
type Layout = "stacked" | "joined";

interface OptinFormProps {
  submitLabel?: string;
  showFootnote?: boolean;
  variant?: Variant;
  layout?: Layout;
  /** 60px tall, two equal halves, no icon (joined layout only; /brief). */
  compact?: boolean;
  /** Shown under the form until signup succeeds (joined layout only). */
  note?: React.ReactNode;
  /** Kit form to subscribe into; defaults to the /brief form. */
  kitForm?: { id: string; uid: string };
  /** Adds a first-name field (Kit's `fields[first_name]`) before the email (joined layout only). */
  firstName?: boolean;
  /** Sent with the signup as Kit custom fields: `{ quiz_result: "C" }` posts `fields[quiz_result]=C`. */
  hiddenFields?: Record<string, string>;
  /** Runs once Kit has accepted the signup. */
  onSuccess?: () => void;
  /** Replaces the default "You're in" panel after signup; `null` shows nothing. */
  successContent?: React.ReactNode;
}

/** The one signup event, on every page. The page is in `landing_page`. */
export const SIGNUP_EVENT = "newsletter_signup_completed";

/** A signup Kit refused or that never reached Kit (http_status 0 = network). */
export const SIGNUP_FAILED_EVENT = "newsletter_signup_failed";

export function OptinForm({
  submitLabel = "Get My Briefing",
  showFootnote = true,
  variant = "light",
  layout = "stacked",
  compact = false,
  note,
  kitForm = DEFAULT_KIT_FORM,
  firstName = false,
  hiddenFields,
  onSuccess,
  successContent,
}: OptinFormProps = {}) {
  const KIT_FORM_UID = kitForm.uid;
  const KIT_SUBSCRIBE_URL = `https://app.kit.com/forms/${kitForm.id}/subscriptions`;
  const formRef = useRef<HTMLFormElement>(null);
  const posthog = usePostHogClient();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const isDark = variant === "dark";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting" || !formRef.current) return;

    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(formRef.current);
    formData.set("referrer", window.location.href);

    try {
      const res = await fetch(KIT_SUBSCRIBE_URL, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) {
        posthog?.capture(SIGNUP_FAILED_EVENT, {
          form_uid: KIT_FORM_UID,
          landing_page: window.location.pathname,
          http_status: res.status,
        });
        setStatus("error");
        setErrorMessage("Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      posthog?.capture(SIGNUP_EVENT, {
        form_uid: KIT_FORM_UID,
        landing_page: window.location.pathname,
      });
      onSuccess?.();
    } catch {
      posthog?.capture(SIGNUP_FAILED_EVENT, {
        form_uid: KIT_FORM_UID,
        landing_page: window.location.pathname,
        http_status: 0,
      });
      setStatus("error");
      setErrorMessage("Network error. Please check your connection.");
    }
  }

  if (status === "success") {
    return successContent !== undefined ? <>{successContent}</> : <SuccessState isDark={isDark} />;
  }


  const isSubmitting = status === "submitting";

  const inputClass = `w-full px-0 py-4 bg-transparent border-b-4 text-xl font-bold placeholder:font-bold outline-none focus:border-bleu-accent transition-all rounded-none ${
    isDark
      ? "border-white/40 text-white placeholder:text-white/60 focus:placeholder:text-white/80"
      : "border-bleu-nuit/40 text-bleu-nuit placeholder:text-bleu-nuit/70 focus:placeholder:text-bleu-nuit/90"
  }`;

  const buttonClass = `w-full ${BUTTON_BASE} ${BUTTON_SIZE.md} ${isDark ? BUTTON_VARIANT.light : BUTTON_VARIANT.dark}`;

  if (layout === "joined") {
    return (
      <div className="w-full">
        <form ref={formRef} onSubmit={handleSubmit}>
          {status === "error" && errorMessage && (
            <ul className="newsletter-error">
              <li>{errorMessage}</li>
            </ul>
          )}

          {hiddenFields &&
            Object.entries(hiddenFields).map(([key, value]) => (
              <input key={key} type="hidden" name={`fields[${key}]`} value={value} />
            ))}

          {/* One object: a single border and offset shadow around field + button */}
          <div className={`flex flex-col sm:flex-row bg-white border-2 border-bleu-nuit focus-within:border-bleu-accent transition-colors shadow-[3px_3px_0_0_var(--bleu-accent)]`}>
            {firstName && (
              <>
                <label htmlFor="first_name" className="sr-only">
                  First Name
                </label>
                <input
                  id="first_name"
                  type="text"
                  name="fields[first_name]"
                  aria-label="First Name"
                  placeholder="First name"
                  required
                  autoComplete="given-name"
                  className="w-full min-w-0 sm:flex-1 h-14 md:h-16 px-5 bg-transparent text-bleu-nuit text-lg font-medium placeholder:text-bleu-nuit/40 rounded-none outline-none border-b-2 sm:border-b-0 sm:border-r-2 border-bleu-nuit/10"
                />
              </>
            )}
            <label htmlFor="email_address" className="sr-only">
              Email Address
            </label>
            <input
              id="email_address"
              type="email"
              name="email_address"
              aria-label="Email Address"
              placeholder="Your email"
              required
              autoComplete="email"
              className={`w-full min-w-0 sm:flex-1 h-14 ${compact ? "" : "md:h-16"} px-5 bg-transparent text-bleu-nuit text-lg font-medium placeholder:text-bleu-nuit/40 rounded-none outline-none`}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className={`h-14 ${compact ? "px-5 sm:w-1/2 sm:text-[1.0625rem]" : "md:h-16 px-5 sm:px-8 sm:text-lg"} inline-flex items-center justify-center gap-3 whitespace-nowrap bg-bleu-nuit text-white text-base font-black uppercase tracking-tight hover:bg-bleu-charron transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {/* Heavier stroke so the line weight sits with the black caps */}
              {!isSubmitting && !compact && <Mail className="w-5 h-5 md:w-6 md:h-6 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
              {isSubmitting ? "Subscribing..." : submitLabel}
            </button>
          </div>
        </form>

        {note}
      </div>
    );
  }

  return (
    <div className="w-full">
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        {status === "error" && errorMessage && (
          <ul className="newsletter-error">
            <li>{errorMessage}</li>
          </ul>
        )}

        <div className="space-y-6">
          <div>
            <label htmlFor="email_address" className="sr-only">
              Email Address
            </label>
            <input
              id="email_address"
              type="email"
              name="email_address"
              aria-label="Email Address"
              placeholder="EMAIL ADDRESS"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div className="pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className={buttonClass}
            >
              {!isSubmitting && <Mail className={BUTTON_ICON.md} strokeWidth={ICON_STROKE} aria-hidden="true" />}
              <span>{isSubmitting ? "Subscribing..." : submitLabel}</span>
            </button>
          </div>
        </div>
      </form>

      {showFootnote && (
        <p className="text-xs text-bleu-nuit/70 font-black uppercase tracking-tight text-center mt-6 selection:bg-bleu-accent selection:text-white">
          50+ founders coached since 2019
        </p>
      )}
    </div>
  );
}

function SuccessState({ isDark }: { isDark: boolean }) {
  return (
    <div className="w-full flex flex-col items-center justify-center py-12 text-center">
      <div className={`flex items-center justify-center w-16 h-16 mb-6 bg-bleu-accent rounded-full border-2 shadow-brutal-sm ${isDark ? "border-white" : "border-bleu-nuit"}`}>
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <p className={`text-2xl font-black uppercase tracking-tighter ${isDark ? "text-white" : "text-bleu-nuit"}`}>
        You&apos;re in.
      </p>
      <p className={`mt-2 text-base font-bold ${isDark ? "text-white/70" : "text-bleu-nuit/70"}`}>
        If you&apos;re new here, look for my welcome email. See you on Thursday.
      </p>
      <div className={`mt-8 pt-8 border-t-2 w-full ${isDark ? "border-white/10" : "border-bleu-nuit/10"}`}>
        <p className={`text-sm font-bold uppercase tracking-tighter mb-4 ${isDark ? "text-white/70" : "text-bleu-nuit/70"}`}>
          Ready to move faster?
        </p>
        <button
          type="button"
          {...BOOKING_BUTTON_ATTRIBUTES}
          className={`${BUTTON_BASE} ${BUTTON_SIZE.sm} ${isDark ? BUTTON_VARIANT.light : BUTTON_VARIANT.dark}`}
        >
          <Calendar className={BUTTON_ICON.sm} strokeWidth={ICON_STROKE} aria-hidden="true" />
          Book Restart Audit
        </button>
      </div>
    </div>
  );
}
