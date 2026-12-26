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
  Download,
  Globe,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { downloadVipCardPng } from "@/lib/vip-card-canvas";
import { NativeDialog } from "@/components/ui/native-dialog";
import { Button } from "@/components/ui/button";
import {
  Bdi,
  EASE_OUT,
  SPRING_SNAPPY,
} from "@/components/motion/MotionPrimitives";

// Production Phase A: set NEXT_PUBLIC_GROW_PAYMENT_URL to Muchiler's live Grow payment page (e.g. "https://pay.grow.link/...").
// In Production Phase A, Step 1 persists the applicant + selfie to Supabase (RLS + private Storage bucket),
// and Step 2 redirects to GROW_PAYMENT_LINK_URL. In POC mode (empty), clicking proceeds smoothly to Step 3.
// Keep demo auto-fill active in POC pitch mode; set NEXT_PUBLIC_DEMO_MODE=false in production.
const SHOW_DEMO_FILL = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
const GROW_PAYMENT_LINK_URL = process.env.NEXT_PUBLIC_GROW_PAYMENT_URL || "";

const ALLOWED_SELFIE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_SELFIE_BYTES = 5 * 1024 * 1024; // 5MB

const SIGNUP_STEPS = [
  { num: 1 as const, label: "פרטים וסלפי", hasBrand: false },
  { num: 2 as const, label: "מעבר ל-", brand: "Grow", hasBrand: true },
  { num: 3 as const, label: "אישור בקשה", hasBrand: false },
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
  const [useDemoAvatar, setUseDemoAvatar] = React.useState(true);
  const [downloading, setDownloading] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);
  const [downloadError, setDownloadError] = React.useState<string | null>(null);
  const [validThru, setValidThru] = React.useState("12/27");

  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const phoneInputRef = React.useRef<HTMLInputElement>(null);
  const closeResetTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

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
      nameInputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frameId);
  }, [open, step]);

  // Compute validThru safely after mount without calling new Date() during render
  React.useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const now = new Date();
      const exp = new Date(now.getFullYear() + 1, now.getMonth(), 1);
      const mm = String(exp.getMonth() + 1).padStart(2, "0");
      const yy = String(exp.getFullYear()).slice(-2);
      setValidThru(`${mm}/${yy}`);
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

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
    setUseDemoAvatar(false);
  };

  // Demo helper fills applicant fields only; leaves privacyConsent unchecked to demonstrate explicit opt-in
  const handleFillDemoDetails = () => {
    setFullNameEn("OMER COHEN");
    setPhone("054-6281190");
    setPhoneError(null);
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
      setSavedNotice(false);
      setPhoneError(null);
      setSelfieError(null);
      setDownloadError(null);
    }, 200);
  }, [onClose]);

  const handleProceedToGrow = () => {
    if (GROW_PAYMENT_LINK_URL) {
      window.location.assign(GROW_PAYMENT_LINK_URL);
      return;
    }
    goToStep(3);
  };

  const displayCardName =
    fullNameEn.trim().toUpperCase() || "OMER COHEN";

  const handleDownloadCard = async () => {
    setDownloading(true);
    setDownloadError(null);
    setSavedNotice(false);
    try {
      await downloadVipCardPng({
        fullNameEn: displayCardName,
        validThru,
        selfieUrl: selfiePreviewUrl,
      });
      setSavedNotice(true);
    } catch {
      setDownloadError("לא הצלחנו ליצור את קובץ הכרטיס. נסו שוב.");
    } finally {
      setDownloading(false);
    }
  };

  const modalTitle =
    mode === "renew" ? (
      <>
        הארכת תוקף מוצ׳יקארד (<Bdi>149 ₪</Bdi> לשנה)
      </>
    ) : (
      <>
        הצטרפות למועדון מוצ׳יקארד (<Bdi>149 ₪</Bdi> לשנה)
      </>
    );

  const stepProgressBar = (
    <div
      aria-label="שלבי ההרשמה"
      className="grid grid-cols-3 gap-1.5 text-center text-xs font-bold"
    >
      {SIGNUP_STEPS.map((s) => {
        const isActive = step === s.num;
        const isDone = step > s.num;
        return (
          <div
            key={s.num}
            aria-current={isActive ? "step" : undefined}
            className={`inline-flex min-h-8 items-center justify-center gap-1 rounded-lg border px-1.5 py-1 leading-tight transition-colors ${
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : isDone
                ? "border-nature/30 bg-nature-soft text-nature-soft-foreground"
                : "border-border bg-card text-muted-foreground"
            }`}
          >
            {isDone ? (
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <span className="shrink-0 tabular-nums">{s.num}.</span>
            )}
            <span>
              {s.label}
              {s.hasBrand && <Bdi>{s.brand}</Bdi>}
            </span>
          </div>
        );
      })}
    </div>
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
          המשך למעבר לתשלום (<Bdi>149</Bdi>{"\u00A0"}₪)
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
            מעבר לתשלום מאובטח ב-<Bdi>Grow</Bdi> (<Bdi>149</Bdi>{"\u00A0"}₪)
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </div>
    ) : (
      <div className="space-y-2">
        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            disabled={downloading}
            onClick={handleDownloadCard}
            className="min-h-11 sm:min-h-10"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {downloading
                ? "מייצר תמונה..."
                : savedNotice
                ? "נשמר בגלריה ✓"
                : "שמירת תצוגה מקדימה"}
            </span>
          </Button>
          <Button
            type="button"
            variant="default"
            onClick={handleClose}
            className="flex-1 min-h-11 sm:min-h-10 font-bold"
          >
            סיום וחזרה להטבות
          </Button>
        </div>
        {downloadError && (
          <p
            role="alert"
            className="text-center text-xs font-semibold text-danger-foreground"
          >
            {downloadError}
          </p>
        )}
      </div>
    );

  return (
    <NativeDialog
      open={open}
      onClose={handleClose}
      title={modalTitle}
      subtitle="מעל 800 הנחות בהוסטלים, טרקים, השכרת רכב וכרטיסי יציאה חינם"
      headerExtra={stepProgressBar}
      footer={stickyFooter}
    >
      <AnimatePresence mode="wait" initial={false}>
        {/* STEP 1: Traveler Details, Selfie & Amendment 13 Consent */}
        {step === 1 && (
          <m.form
            id="muchicard-step1-form"
            key="step-1"
            initial={{ opacity: 0, x: direction * -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * 16 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!privacyConsent) return;
              const digitsCount = phone.replace(/\D/g, "").length;
              if (digitsCount < 9) {
                setPhoneError("יש להזין מספר טלפון תקין (לפחות 9 ספרות).");
                phoneInputRef.current?.focus();
                return;
              }
              setPhoneError(null);
              goToStep(2);
            }}
            className="space-y-3.5 text-start"
          >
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
                autoFocus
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
                  aria-describedby={phoneError ? "mc-phone-error" : undefined}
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

            {/* Selfie Upload + Rounded Live Preview */}
            <div className="space-y-2.5 rounded-xl border border-dashed border-primary/35 bg-primary-soft/45 p-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-xs font-extrabold text-foreground">
                  העלאת תמונת סלפי לכרטיס
                </span>
                <span className="text-xs font-semibold text-primary-soft-foreground">
                  תמונת פנים ברורה ללא כובע וללא משקפיים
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
                  ) : useDemoAvatar ? (
                    <div
                      className="flex h-full w-full items-center justify-center bg-primary-soft text-primary-soft-foreground"
                      aria-label="תמונת ברירת מחדל לתצוגה"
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
                  <label className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover">
                    <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {selfiePreviewUrl
                        ? "החלפת תמונת סלפי"
                        : "בחירת סלפי מהטלפון / מצלמה"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {selfieError ? (
                    <p
                      role="alert"
                      className="text-xs font-semibold leading-snug text-danger-foreground"
                    >
                      {selfieError}
                    </p>
                  ) : (
                    <p className="text-xs leading-snug text-muted-foreground">
                      {selfiePreviewUrl
                        ? "התמונה נטענה ותופיע בתצוגה המקדימה של הכרטיס."
                        : "התמונה משמשת לזיהוי אישי בקבלה בהוסטלים ובאטרקציות."}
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
                  אני מאשר/ת את מסירת הפרטים ותמונת הסלפי לצורך הנפקת כרטיס מוצ׳יקארד *
                </strong>{" "}
                - הפרטים והסלפי נשמרים באחסון פרטי ומאובטח (ניתן לבקש מחיקה בכל עת),
                והתשלום מועבר לעמוד הסליקה המאובטח של <Bdi>Grow</Bdi>, בהתאם ל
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
                <strong>מעוניין/ת לקבל הצעה משתלמת לביטוח נסיעות לחו״ל</strong>{" "}
                מותאם לתרמילאים בדרום ומרכז אמריקה (אופציונלי).
              </span>
            </label>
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
            {/* Clean Membership Summary Card */}
            <div className="space-y-3 rounded-xl border border-border bg-muted/45 p-4">
              <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
                <div className="space-y-0.5">
                  <div className="text-sm font-extrabold text-foreground">
                    חברות <Bdi>MuchiCard</Bdi> ל-12 חודשים
                  </div>
                  <div className="text-xs font-medium text-muted-foreground">
                    תשלום חד-פעמי · ללא חידוש אוטומטי
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap text-2xl font-extrabold text-primary tabular-nums">
                  <Bdi>149</Bdi>{"\u00A0"}₪
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-muted-foreground">
                    שם בכרטיס (כמו בדרכון):
                  </span>
                  <Bdi className="font-extrabold text-foreground">
                    {displayCardName}
                  </Bdi>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-muted-foreground">
                    תוקף הכרטיס:
                  </span>
                  <span className="font-bold text-foreground">
                    שנה מלאה (עד <Bdi>{validThru}</Bdi>)
                  </span>
                </div>

                {email.trim() && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-muted-foreground">
                      מייל לקבלת הכרטיס:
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
                  אמצעי תשלום נתמכים בעמוד <Bdi>Grow</Bdi>:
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
                התשלום מתבצע בעמוד הסליקה המאובטח של <Bdi>Grow</Bdi>. האתר אינו
                שומר פרטי אשראי.
              </p>
            </div>
          </m.div>
        )}

        {/* STEP 3: Accurate Request Received Confirmation + VIP Card Preview */}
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
                הבקשה התקבלה! הכרטיס בדרך אליכם
              </h3>
              <p className="text-xs leading-relaxed text-foreground/85 sm:text-sm">
                לאחר אימות הסלפי והתשלום על ידי צוות מוצ׳ילר, הכרטיס הדיגיטלי
                יישלח ישירות למייל שלכם תוך עד <Bdi>2</Bdi> ימי עסקים.
              </p>
            </div>

            {/* VIP Card Preview */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-muted-foreground">
                תצוגה מקדימה של הכרטיס
              </div>

              <div
                style={{ perspective: 900 }}
                className="mx-auto w-full max-w-[420px]"
              >
                <m.div
                  dir="ltr"
                  whileHover={{ rotateX: 2, rotateY: -3, scale: 1.015 }}
                  transition={SPRING_SNAPPY}
                  className="group relative aspect-[522/327] w-full overflow-hidden rounded-xl border border-vip-gold/35 bg-linear-to-br from-vip-surface via-vip-surface-mid to-vip-surface-deep p-3.5 text-vip-foreground shadow-xl select-none sm:p-4"
                >
                  {/* Soft diagonal metallic sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-tr from-transparent via-white/8 to-vip-gold/10 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  {/* One-time Gold Sheen sweep on entry + hover re-trigger */}
                  <div
                    aria-hidden="true"
                    data-sheen="active"
                    className="vip-sheen-layer pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
                  />

                  <div className="relative z-10 grid h-full grid-cols-12 items-center gap-3 sm:gap-3.5">
                    {/* Left Column: Traveler Selfie + Gold Verified Seal + VALID THRU */}
                    <div className="col-span-4 flex h-full flex-col items-center justify-between py-0.5">
                      <div className="text-center">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-vip-foreground/70 whitespace-nowrap">
                          MEMBER ID
                        </div>
                        <div className="text-[11px] font-extrabold tracking-wider text-vip-gold tabular-nums">
                          MC-2026-4812
                        </div>
                      </div>

                      <div className="relative h-24 w-full overflow-hidden rounded-lg border border-vip-gold/50 bg-vip-surface-deep shadow-md sm:h-30">
                        {selfiePreviewUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={selfiePreviewUrl}
                            alt={displayCardName}
                            width={120}
                            height={120}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-white/8 text-vip-gold">
                            <UserCheck
                              className="h-8 w-8 sm:h-9 sm:w-9"
                              aria-hidden="true"
                            />
                            <span className="mt-1 text-[10px] font-bold tracking-wide text-vip-foreground/85 whitespace-nowrap">
                              PHOTO ID
                            </span>
                          </div>
                        )}

                        <span className="absolute end-1.5 bottom-1.5 inline-flex items-center gap-0.5 rounded bg-vip-gold px-1.5 py-0.5 text-[10px] font-black tracking-wide text-vip-gold-foreground shadow">
                          ✓ VERIFIED
                        </span>
                      </div>

                      <div className="w-full pt-0.5 text-start">
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-vip-foreground/65">
                          VALID THRU
                        </div>
                        <div className="text-xs font-extrabold tracking-wider text-vip-gold tabular-nums whitespace-nowrap">
                          {validThru}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: MUCHI CARD Gold Mark + Member Name + MUCHILER.CO.IL */}
                    <div className="col-span-8 flex h-full min-w-0 flex-col justify-between py-0.5 text-start">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-heading text-base font-extrabold tracking-tight text-vip-foreground sm:text-lg whitespace-nowrap">
                          MUCHI <span className="text-vip-gold">CARD</span>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-vip-gold/40 bg-vip-gold/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-vip-gold whitespace-nowrap">
                          <Globe
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span>LATAM VIP</span>
                        </span>
                      </div>

                      <div className="my-auto space-y-1.5 pt-1">
                        <div className="truncate text-[clamp(1rem,4.3vw,1.3rem)] font-black tracking-wide text-white">
                          {displayCardName}
                        </div>
                        <div className="text-[11px] font-bold tracking-widest text-vip-gold/90 sm:text-xs">
                          VIP MEMBER CARD
                        </div>
                        <div className="inline-flex max-w-full flex-wrap items-center gap-x-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-vip-foreground sm:text-[11px]">
                          <span>800+ Discounts ·</span>
                          <span className="text-vip-gold whitespace-nowrap">
                            10%-25% OFF
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-1.5 text-[10px] sm:text-[11px]">
                        <span className="text-vip-foreground/75 whitespace-nowrap">
                          Show at reception
                        </span>
                        <span className="font-extrabold tracking-wider text-vip-gold whitespace-nowrap">
                          MUCHILER.CO.IL
                        </span>
                      </div>
                    </div>
                  </div>
                </m.div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-muted/60 p-3 text-start text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck
                className="me-1 inline h-4 w-4 text-nature"
                aria-hidden="true"
              />
              לאחר קבלת הכרטיס הרשמי למייל, שמרו אותו לגלריה להצגה בקבלה גם ללא
              קליטה בהרים ובטרקים.
            </div>

            {savedNotice && (
              <p className="flex items-center justify-center gap-1 text-xs font-bold text-nature">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>תצוגת הכרטיס נשמרה במכשיר!</span>
              </p>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </NativeDialog>
  );
}
