"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Info,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { NativeDialog } from "@/components/ui/native-dialog";
import { Button } from "@/components/ui/button";
import { Bdi, EASE_OUT } from "@/components/motion/MotionPrimitives";

// Production Phase A: set NEXT_PUBLIC_GROW_PAYMENT_URL / NEXT_PUBLIC_GROW_RENEW_URL to Muchiler's live Grow payment pages.
// In Production Phase A, Step 1 persists the applicant + selfie to Supabase (RLS + private Storage bucket),
// and Step 2 redirects to the matching Grow checkout URL. In POC mode (empty), clicking proceeds to Step 3 confirmation.
// Keep demo auto-fill active in POC pitch mode; set NEXT_PUBLIC_DEMO_MODE=false in production.
const SHOW_DEMO_FILL = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
const GROW_PAYMENT_LINK_URL = process.env.NEXT_PUBLIC_GROW_PAYMENT_URL || "";
const GROW_RENEW_PAYMENT_LINK_URL = process.env.NEXT_PUBLIC_GROW_RENEW_URL || "";

const ALLOWED_SELFIE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_SELFIE_BYTES = 5 * 1024 * 1024; // 5MB

const NEW_SIGNUP_STEPS = [
  { num: 1 as const, label: "פרטים וסלפי" },
  { num: 2 as const, label: "תשלום מאובטח" },
  { num: 3 as const, label: "אישור בקשה" },
];

const RENEW_SIGNUP_STEPS = [
  { num: 1 as const, label: "אימייל והנחיות" },
  { num: 2 as const, label: "תשלום מאובטח" },
  { num: 3 as const, label: "אישור בקשה" },
];

const SUPPORTED_PAYMENT_METHODS = [
  { label: "Bit", dir: "ltr" as const },
  { label: "Apple Pay", dir: "ltr" as const },
  { label: "Google Pay", dir: "ltr" as const },
  { label: "ויזה / מאסטרקארד", dir: "rtl" as const },
];

interface MuchicardSignupModalProps {
  open: boolean;
  onClose: () => void;
  mode?: "new" | "renew";
}

export function MuchicardSignupModal({
  open,
  onClose,
  mode = "new",
}: MuchicardSignupModalProps) {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [phoneError, setPhoneError] = React.useState<string | null>(null);
  const [fullNameEn, setFullNameEn] = React.useState("");
  const [privacyConsent, setPrivacyConsent] = React.useState(false);
  const [wantsInsurance, setWantsInsurance] = React.useState(false);
  const [selfiePreviewUrl, setSelfiePreviewUrl] = React.useState<string | null>(
    null
  );
  const [selfieError, setSelfieError] = React.useState<string | null>(null);
  const [useDemoSelfie, setUseDemoSelfie] = React.useState(false);

  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const phoneInputRef = React.useRef<HTMLInputElement>(null);
  const emailInputRef = React.useRef<HTMLInputElement>(null);
  const selfieInputRef = React.useRef<HTMLInputElement>(null);
  const closeResetTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const isRenew = mode === "renew";
  const signupSteps = isRenew ? RENEW_SIGNUP_STEPS : NEW_SIGNUP_STEPS;
  const activeGrowPaymentUrl = isRenew
    ? GROW_RENEW_PAYMENT_LINK_URL
    : GROW_PAYMENT_LINK_URL;

  const goToStep = (next: 1 | 2 | 3) => {
    setDirection(next >= step ? 1 : -1);
    setStep(next);
  };

  // Cancel any pending close-reset timer if the modal is reopened
  React.useEffect(() => {
    if (open && closeResetTimerRef.current) {
      clearTimeout(closeResetTimerRef.current);
      closeResetTimerRef.current = null;
    }
  }, [open]);

  // Clear pending close-reset timer on unmount
  React.useEffect(() => {
    return () => {
      if (closeResetTimerRef.current) {
        clearTimeout(closeResetTimerRef.current);
      }
    };
  }, []);

  // Focus the first field when modal opens on Step 1 so focus never sits on the close X button
  React.useEffect(() => {
    if (!open || step !== 1) return;
    const frameId = requestAnimationFrame(() => {
      if (mode === "renew") {
        emailInputRef.current?.focus();
      } else {
        nameInputRef.current?.focus();
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, [open, step, mode]);

  // Clean up object URL when changed/unmounted
  React.useEffect(() => {
    return () => {
      if (selfiePreviewUrl) {
        URL.revokeObjectURL(selfiePreviewUrl);
      }
    };
  }, [selfiePreviewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_SELFIE_TYPES.has(file.type)) {
      setSelfieError("יש לבחור תמונה בפורמט JPG, PNG או WebP בלבד.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_SELFIE_BYTES) {
      setSelfieError("גודל התמונה המקסימלי הוא 5MB.");
      e.target.value = "";
      return;
    }

    setSelfieError(null);
    if (selfiePreviewUrl) {
      URL.revokeObjectURL(selfiePreviewUrl);
    }
    setSelfiePreviewUrl(URL.createObjectURL(file));
    setUseDemoSelfie(false);
  };

  // Demo helper fills applicant fields + demo selfie flag; leaves privacyConsent unchecked to demonstrate explicit opt-in
  const handleFillDemoDetails = () => {
    setFullNameEn("OMER COHEN");
    setPhone("054-6281190");
    setPhoneError(null);
    setEmail("omer.cohen@gmail.com");
    setSelfieError(null);
    setUseDemoSelfie(true);
  };

  // Demo helper for renewal mode; leaves privacyConsent unchecked
  const handleFillDemoEmail = () => {
    setEmail("omer.cohen@gmail.com");
  };

  const handleClose = React.useCallback(() => {
    onClose();
    if (closeResetTimerRef.current) {
      clearTimeout(closeResetTimerRef.current);
    }
    closeResetTimerRef.current = setTimeout(() => {
      closeResetTimerRef.current = null;
      setStep(1);
      setDirection(1);
      setPrivacyConsent(false);
      setPhoneError(null);
      setSelfieError(null);
      setUseDemoSelfie(false);
    }, 200);
  }, [onClose]);

  const handleProceedToGrow = () => {
    if (activeGrowPaymentUrl) {
      window.location.assign(activeGrowPaymentUrl);
      return;
    }
    goToStep(3);
  };

  const displayCardName = fullNameEn.trim().toUpperCase();

  const modalTitle = isRenew ? (
    <>
      הארכת תוקף מוצ׳יקארד (<Bdi>15</Bdi>{"\u00A0"}₪ לחודש)
    </>
  ) : (
    <>
      הצטרפות למועדון מוצ׳יקארד (<Bdi>149</Bdi>{"\u00A0"}₪ לשנה)
    </>
  );

  const modalSubtitle = isRenew
    ? "הארכה לכרטיס בתוקף בלבד · מינימום 30 ₪ (חודשיים) · פעם אחת בלבד"
    : "מעל 800 הנחות בהוסטלים, טרקים, השכרת רכב וכרטיסי יציאה חינם";

  const stepProgressBar = (
    <ol
      aria-label="שלבי ההרשמה"
      className="pointer-events-none flex select-none items-center justify-between gap-2 text-xs"
    >
      {signupSteps.map((s, idx) => {
        const isActive = step === s.num;
        const isDone = step > s.num;
        return (
          <React.Fragment key={s.num}>
            <li
              aria-current={isActive ? "step" : undefined}
              className="flex min-w-0 items-center gap-1.5"
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : isDone
                      ? "bg-nature text-nature-foreground"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {isDone ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  s.num
                )}
              </span>
              <span
                className={`truncate leading-tight ${
                  isActive
                    ? "font-bold text-foreground"
                    : isDone
                      ? "font-semibold text-nature-soft-foreground"
                      : "font-medium text-muted-foreground"
                }`}
              >
                {s.label}
              </span>
            </li>
            {idx < signupSteps.length - 1 && (
              <span
                aria-hidden="true"
                className={`h-px min-w-3 flex-1 transition-colors ${
                  step > s.num ? "bg-nature/45" : "bg-border"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </ol>
  );

  const stickyFooter =
    step === 1 ? (
      <Button
        type="submit"
        form="muchicard-step1-form"
        variant="accent"
        size="lg"
        className="w-full min-h-11 font-extrabold"
      >
        <span>
          {isRenew ? (
            <>
              לתשלום (מ-<Bdi>30</Bdi>{"\u00A0"}₪)
            </>
          ) : (
            <>
              לתשלום <Bdi>149</Bdi>{"\u00A0"}₪
            </>
          )}
        </span>
        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
      </Button>
    ) : step === 2 ? (
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => goToStep(1)}
          className="min-h-11 px-4"
        >
          חזרה
        </Button>
        <Button
          type="button"
          variant="accent"
          size="lg"
          onClick={handleProceedToGrow}
          className="flex-1 min-h-11 font-extrabold"
        >
          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {isRenew ? (
              "מעבר לתשלום מאובטח"
            ) : (
              <>
                מעבר לתשלום מאובטח (<Bdi>149</Bdi>{"\u00A0"}₪)
              </>
            )}
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </div>
    ) : (
      <Button
        type="button"
        variant="default"
        onClick={handleClose}
        className="w-full min-h-11 sm:min-h-10 font-bold"
      >
        סיום וחזרה להטבות
      </Button>
    );

  return (
    <NativeDialog
      open={open}
      onClose={handleClose}
      title={modalTitle}
      subtitle={modalSubtitle}
      headerExtra={stepProgressBar}
      footer={stickyFooter}
    >
      <AnimatePresence mode="wait" initial={false}>
        {/* STEP 1: New Signup Details & Required Selfie OR Renewal Email & Rules */}
        {step === 1 && (
          <m.form
            id="muchicard-step1-form"
            key={isRenew ? "step-1-renew" : "step-1-new"}
            initial={{ opacity: 0, x: direction * -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * 16 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!privacyConsent) return;

              if (isRenew) {
                goToStep(2);
                return;
              }

              const digitsCount = phone.replace(/\D/g, "").length;
              if (digitsCount < 9) {
                setPhoneError("יש להזין מספר טלפון תקין (לפחות 9 ספרות).");
                phoneInputRef.current?.focus();
                return;
              }
              setPhoneError(null);

              if (!selfiePreviewUrl && !useDemoSelfie) {
                setSelfieError(
                  "יש לצרף תמונת פנים ברורה (סלפי) לצורך הנפקת הכרטיס."
                );
                selfieInputRef.current?.focus();
                return;
              }
              setSelfieError(null);
              goToStep(2);
            }}
            className="space-y-3.5 text-start"
          >
            {isRenew ? (
              <>
                {/* Renewal Rules Card matching Muchiler's real extend.html policy */}
                <div className="space-y-2 rounded-xl border border-border bg-muted/45 p-3.5 text-xs leading-relaxed">
                  <div className="font-bold text-foreground">
                    הנחיות להארכת תוקף הכרטיס:
                  </div>
                  <ul className="list-disc space-y-1 ps-4 text-muted-foreground">
                    <li>
                      עלות ההארכה: <Bdi>15</Bdi>{"\u00A0"}₪ לחודש (מינימום{" "}
                      <Bdi>30</Bdi>{"\u00A0"}₪ לחודשיים).
                    </li>
                    <li>
                      ניתן להאריך כרטיס שעדיין בתוקף בלבד (לא ניתן להאריך כרטיס
                      שפג תוקפו).
                    </li>
                    <li>
                      ניתן להאריך פעם אחת בלבד, ללא צורך בהעלאת סלפי חדש.
                    </li>
                    <li>יש להזין את כתובת האימייל שאיתה נרשמתם במקור.</li>
                  </ul>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="mc-renew-email"
                      className="block text-xs font-bold text-foreground"
                    >
                      אימייל ההרשמה המקורי *
                    </label>
                    {SHOW_DEMO_FILL && (
                      <button
                        type="button"
                        onClick={handleFillDemoEmail}
                        className="cursor-pointer rounded px-1.5 py-0.5 text-xs font-semibold text-primary hover:bg-primary-soft transition-colors"
                      >
                        מילוי אימייל הדגמה
                      </button>
                    )}
                  </div>
                  <input
                    ref={emailInputRef}
                    id="mc-renew-email"
                    type="email"
                    required
                    autoComplete="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                {/* Required Amendment 13 Opt-In Consent (UNCHECKED by default) */}
                <label
                  htmlFor="mc-privacy-consent"
                  className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-card p-3 text-xs transition-colors hover:border-primary/40"
                >
                  <input
                    id="mc-privacy-consent"
                    type="checkbox"
                    required
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary"
                  />
                  <span className="leading-relaxed text-foreground">
                    <strong className="font-bold">
                      אני מאשר/ת שימוש בכתובת האימייל לצורך הארכת כרטיס מוצ׳יקארד
                      קיים *
                    </strong>{" "}
                    - הפרטים משמשים לאיתור הכרטיס והארכת תוקפו בלבד, והתשלום
                    מועבר לעמוד תשלום מאובטח, בהתאם ל
                    <Link
                      href="/privacy"
                      onClick={handleClose}
                      className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
                    >
                      מדיניות הפרטיות (תיקון 13)
                    </Link>
                    .
                  </span>
                </label>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="mc-name-en"
                      className="block text-xs font-bold text-foreground"
                    >
                      שם מלא באנגלית (כמו בדרכון) *
                    </label>
                    {SHOW_DEMO_FILL && (
                      <button
                        type="button"
                        onClick={handleFillDemoDetails}
                        className="cursor-pointer rounded px-1.5 py-0.5 text-xs font-semibold text-primary hover:bg-primary-soft transition-colors"
                      >
                        מילוי פרטי הדגמה
                      </button>
                    )}
                  </div>
                  <input
                    ref={nameInputRef}
                    id="mc-name-en"
                    type="text"
                    required
                    autoComplete="name"
                    dir="ltr"
                    value={fullNameEn}
                    onChange={(e) => setFullNameEn(e.target.value)}
                    placeholder="e.g. OMER COHEN"
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm font-bold uppercase text-foreground placeholder:font-normal placeholder:normal-case placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="mc-phone"
                      className="block text-xs font-bold text-foreground"
                    >
                      טלפון נייד (וואטסאפ) *
                    </label>
                    <input
                      ref={phoneInputRef}
                      id="mc-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      dir="ltr"
                      aria-invalid={Boolean(phoneError)}
                      aria-describedby={
                        phoneError ? "mc-phone-error" : undefined
                      }
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) setPhoneError(null);
                      }}
                      placeholder="054-0000000"
                      className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                    />
                    {phoneError && (
                      <p
                        id="mc-phone-error"
                        role="alert"
                        className="text-xs font-semibold leading-snug text-danger-foreground"
                      >
                        {phoneError}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="mc-email"
                      className="block text-xs font-bold text-foreground"
                    >
                      אימייל לקבלת הכרטיס *
                    </label>
                    <input
                      id="mc-email"
                      type="email"
                      required
                      autoComplete="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>

                {/* Required Selfie Upload + Rounded Preview */}
                <div className="space-y-2.5 rounded-xl border border-dashed border-primary/35 bg-primary-soft/45 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-xs font-extrabold text-foreground">
                      העלאת תמונת סלפי לכרטיס *
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-primary/25 bg-card shadow-xs">
                      {selfiePreviewUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={selfiePreviewUrl}
                          alt="תצוגה מקדימה של הסלפי"
                          width={56}
                          height={56}
                          className="h-full w-full object-cover"
                        />
                      ) : useDemoSelfie ? (
                        <div
                          className="flex h-full w-full items-center justify-center bg-primary-soft text-primary-soft-foreground"
                          aria-label="תמונת הדגמה נבחרה"
                        >
                          <UserCheck className="h-6 w-6" aria-hidden="true" />
                        </div>
                      ) : (
                        <Camera
                          className="h-5 w-5 text-muted-foreground"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="flex-1 space-y-1.5">
                      <label className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover focus-within:ring-2 focus-within:ring-primary/30 focus-within:ring-offset-2">
                        <Camera
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {selfiePreviewUrl
                            ? "החלפת תמונת סלפי"
                            : "בחירת סלפי מהטלפון / מצלמה"}
                        </span>
                        <input
                          ref={selfieInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          aria-invalid={Boolean(selfieError)}
                          aria-describedby={
                            selfieError ? "mc-selfie-error" : undefined
                          }
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      {selfieError ? (
                        <p
                          id="mc-selfie-error"
                          role="alert"
                          className="text-xs font-semibold leading-snug text-danger-foreground"
                        >
                          {selfieError}
                        </p>
                      ) : (
                        <p className="text-xs leading-snug text-muted-foreground">
                          {selfiePreviewUrl
                            ? "תמונת הסלפי צורפה בהצלחה ותשמש להנפקת הכרטיס."
                            : useDemoSelfie
                              ? "מצב הדגמה: נבחרה תמונת דמו (בהרשמה אמיתית נדרשת העלאת סלפי)."
                              : "תמונת פנים ברורה ללא כובע וללא משקפיים - חובה להנפקת הכרטיס."}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Required Amendment 13 Opt-In Consent (UNCHECKED by default) */}
                <label
                  htmlFor="mc-privacy-consent"
                  className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-card p-3 text-xs transition-colors hover:border-primary/40"
                >
                  <input
                    id="mc-privacy-consent"
                    type="checkbox"
                    required
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary"
                  />
                  <span className="leading-relaxed text-foreground">
                    <strong className="font-bold">
                      אני מאשר/ת את מסירת הפרטים ותמונת הסלפי לצורך הנפקת כרטיס
                      מוצ׳יקארד *
                    </strong>{" "}
                    - הפרטים והסלפי נשמרים באחסון פרטי ומאובטח (ניתן לבקש מחיקה
                    בכל עת), והתשלום מתבצע בעמוד תשלום מאובטח, בהתאם ל
                    <Link
                      href="/privacy"
                      onClick={handleClose}
                      className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
                    >
                      מדיניות הפרטיות (תיקון 13)
                    </Link>
                    .
                  </span>
                </label>

                {/* Optional Travel Insurance Quote Checkbox */}
                <label
                  htmlFor="mc-insurance-optin"
                  className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-muted/50 p-3 text-xs"
                >
                  <input
                    id="mc-insurance-optin"
                    type="checkbox"
                    checked={wantsInsurance}
                    onChange={(e) => setWantsInsurance(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary"
                  />
                  <span className="leading-snug text-foreground">
                    <strong>
                      מעוניין/ת לקבל הצעה משתלמת לביטוח נסיעות לחו״ל
                    </strong>{" "}
                    מותאם לתרמילאים בדרום ומרכז אמריקה (אופציונלי).
                  </span>
                </label>
              </>
            )}
          </m.form>
        )}

        {/* STEP 2: Summary & Secure Grow Redirect (NO credit card fields on site) */}
        {step === 2 && (
          <m.div
            key="step-2"
            initial={{ opacity: 0, x: direction * -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * 16 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="space-y-4 text-start"
          >
            {/* Clean Membership / Renewal Summary Card */}
            <div className="space-y-3 rounded-xl border border-border bg-muted/45 p-4">
              <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
                <div className="space-y-0.5">
                  <div className="text-sm font-extrabold text-foreground">
                    {isRenew ? (
                      <>
                        הארכת תוקף <Bdi>MuchiCard</Bdi>
                      </>
                    ) : (
                      <>
                        חברות <Bdi>MuchiCard</Bdi> ל-12 חודשים
                      </>
                    )}
                  </div>
                  <div className="text-xs font-medium text-muted-foreground">
                    {isRenew ? (
                      <>
                        <Bdi>15</Bdi>{"\u00A0"}₪ לחודש · מינימום <Bdi>30</Bdi>{"\u00A0"}₪ · בחירת
                        חודשים בעמוד התשלום המאובטח
                      </>
                    ) : (
                      "תשלום חד-פעמי · ללא חידוש אוטומטי"
                    )}
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap text-xl font-extrabold text-primary tabular-nums sm:text-2xl">
                  {isRenew ? (
                    <>
                      <Bdi>15</Bdi>{"\u00A0"}₪/חודש
                    </>
                  ) : (
                    <>
                      <Bdi>149</Bdi>{"\u00A0"}₪
                    </>
                  )}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {!isRenew && displayCardName && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      שם בכרטיס (כמו בדרכון):
                    </span>
                    <Bdi className="font-extrabold text-foreground">
                      {displayCardName}
                    </Bdi>
                  </div>
                )}

                {!isRenew && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      תוקף הכרטיס:
                    </span>
                    <span className="font-bold text-foreground">
                      שנה מלאה מיום ההנפקה
                    </span>
                  </div>
                )}

                {email.trim() && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      {isRenew ? "אימייל ההרשמה המקורי:" : "מייל לקבלת הכרטיס:"}
                    </span>
                    <Bdi className="truncate font-semibold text-foreground">
                      {email.trim()}
                    </Bdi>
                  </div>
                )}
              </div>

              {/* Informational Supported Payment Badges */}
              <div className="space-y-1.5 border-t border-border pt-3">
                <div className="text-xs font-semibold text-muted-foreground">
                  אמצעי תשלום נתמכים בתשלום המאובטח:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SUPPORTED_PAYMENT_METHODS.map((method) => (
                    <span
                      key={method.label}
                      dir={method.dir}
                      className="inline-flex items-center rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-semibold text-foreground"
                    >
                      {method.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Security & Trust Line with Lock Icon */}
            <div className="flex items-start gap-2.5 rounded-xl border border-nature/25 bg-nature-soft p-3 text-xs leading-relaxed text-nature-soft-foreground">
              <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="font-medium">
                התשלום מתבצע בעמוד תשלום מאובטח. האתר אינו שומר פרטי אשראי.
              </p>
            </div>
          </m.div>
        )}

        {/* STEP 3: Clean Request Confirmation (no client-generated card or PNG download) */}
        {step === 3 && (
          <m.div
            key="step-3"
            initial={{ opacity: 0, x: direction * -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * 16 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="space-y-4 text-center"
          >
            {/* Confirmation Header */}
            <div className="space-y-2 rounded-xl border border-nature/25 bg-nature-soft p-4 text-nature-soft-foreground">
              <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-nature text-nature-foreground">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-extrabold text-foreground">
                {isRenew
                  ? "בקשת ההארכה התקבלה!"
                  : "הבקשה התקבלה! הכרטיס יישלח למייל"}
              </h3>
              <p className="text-xs leading-relaxed text-foreground/85 sm:text-sm">
                {isRenew ? (
                  <>
                    לאחר אימות התשלום המאובטח והתאמת המייל לכרטיס הקיים,
                    הכרטיס המעודכן יישלח למייל שלכם תוך עד <Bdi>2</Bdi> ימי
                    עסקים.
                  </>
                ) : (
                  <>
                    לאחר אימות התשלום המאובטח ותמונת הסלפי על ידי צוות מוצ׳ילר,
                    הכרטיס הדיגיטלי הרשמי יישלח למייל שלכם תוך עד <Bdi>2</Bdi>{" "}
                    ימי עסקים (לרוב באותו היום).
                  </>
                )}
              </p>
            </div>

            {/* Compact Summary Block */}
            <div className="space-y-2 rounded-xl border border-border bg-muted/45 p-3.5 text-start text-xs">
              {isRenew ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      מייל ההרשמה:
                    </span>
                    <Bdi className="truncate font-semibold text-foreground">
                      {email.trim()}
                    </Bdi>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      מסלול:
                    </span>
                    <span className="font-bold text-foreground">
                      <Bdi>15</Bdi>{"\u00A0"}₪ לחודש · מינימום <Bdi>30</Bdi>{"\u00A0"}₪
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-border pt-2">
                    <span className="font-medium text-muted-foreground">
                      סטטוס:
                    </span>
                    <span className="font-bold text-primary">
                      ממתין לאימות תשלום ועדכון תוקף
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      שם בכרטיס:
                    </span>
                    <Bdi className="font-extrabold text-foreground">
                      {displayCardName}
                    </Bdi>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      מייל למשלוח:
                    </span>
                    <Bdi className="truncate font-semibold text-foreground">
                      {email.trim()}
                    </Bdi>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      טלפון:
                    </span>
                    <Bdi className="font-semibold text-foreground">
                      {phone.trim()}
                    </Bdi>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-border pt-2">
                    <span className="font-medium text-muted-foreground">
                      סטטוס:
                    </span>
                    <span className="font-bold text-primary">
                      ממתין לאימות תשלום והנפקה
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* What Happens Next Checklist */}
            <div className="space-y-2.5 rounded-xl border border-border bg-card p-3.5 text-start text-xs">
              <div className="font-bold text-foreground">מה קורה עכשיו?</div>
              <ul className="space-y-2.5 text-muted-foreground">
                <li className="flex items-start gap-2.5 leading-relaxed">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-nature"
                    aria-hidden="true"
                  />
                  <span>
                    צוות מוצ׳ילר עובר על הפרטים והתשלום המאובטח ומנפיק את הכרטיס
                    האישי שלכם.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 leading-relaxed">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    הכרטיס הדיגיטלי נשלח למייל. אם לא הגיע, מומלץ לבדוק גם
                    בתיקיית הספאם.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 leading-relaxed">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-nature"
                    aria-hidden="true"
                  />
                  <span>
                    לאחר קבלת הכרטיס הרשמי במייל, שומרים אותו כתמונה בגלריה
                    להצגה בקבלה גם ללא קליטה בהרים ובטרקים.
                  </span>
                </li>
              </ul>
            </div>

            {/* Explicit POC Demo Notice (only when no live Grow payment URL is configured) */}
            {!activeGrowPaymentUrl && (
              <div className="flex items-start gap-2 rounded-xl border border-primary/25 bg-primary-soft/50 p-3 text-start text-xs leading-relaxed text-primary-soft-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>
                  מצב תצוגת <Bdi>POC</Bdi>: לא בוצע חיוב אמיתי ולא נשלחה בקשה.
                  בפרודקשן שלב <Bdi>2</Bdi> מפנה לעמוד תשלום מאובטח, והכרטיס
                  נשלח למייל על ידי צוות מוצ׳ילר לאחר התשלום.
                </p>
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </NativeDialog>
  );
}
