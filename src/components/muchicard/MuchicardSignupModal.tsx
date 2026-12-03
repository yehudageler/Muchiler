"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  CreditCard,
  Download,
  Globe,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { downloadVipCardPng } from "@/lib/vip-card-canvas";
import { NativeDialog } from "@/components/ui/native-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bdi,
  EASE_OUT,
  SPRING_SNAPPY,
} from "@/components/motion/MotionPrimitives";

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
  const [fullNameEn, setFullNameEn] = React.useState("");
  const [wantsInsurance, setWantsInsurance] = React.useState(false);
  const [selfiePreviewUrl, setSelfiePreviewUrl] = React.useState<string | null>(
    null
  );
  const [useDemoAvatar, setUseDemoAvatar] = React.useState(true);
  const [paymentMethod, setPaymentMethod] = React.useState<
    "bit" | "apple" | "card"
  >("bit");
  const [downloading, setDownloading] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);
  const [validThru, setValidThru] = React.useState("11/27");

  const nameInputRef = React.useRef<HTMLInputElement>(null);

  const goToStep = (next: 1 | 2 | 3) => {
    setDirection(next >= step ? 1 : -1);
    setStep(next);
  };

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
    if (selfiePreviewUrl) {
      URL.revokeObjectURL(selfiePreviewUrl);
    }
    setSelfiePreviewUrl(URL.createObjectURL(file));
    setUseDemoAvatar(false);
  };

  const handleFillDemoDetails = () => {
    setFullNameEn("OMER COHEN");
    setPhone("054-6281190");
    setEmail("omer.cohen@gmail.com");
  };

  const handleClose = React.useCallback(() => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setDirection(1);
      setSavedNotice(false);
    }, 200);
  }, [onClose]);

  const displayCardName =
    fullNameEn.trim().toUpperCase() || "OMER COHEN";

  const handleDownloadCard = async () => {
    setDownloading(true);
    try {
      await downloadVipCardPng({
        fullNameEn: displayCardName,
        validThru,
        selfieUrl: selfiePreviewUrl,
      });
      setSavedNotice(true);
    } finally {
      setDownloading(false);
    }
  };

  const modalTitle =
    mode === "renew"
      ? "הארכת תוקף מוצ׳יקארד (₪149 לשנה)"
      : "הצטרפות למועדון מוצ׳יקארד (₪149 לשנה)";

  return (
    <NativeDialog
      open={open}
      onClose={handleClose}
      title={modalTitle}
      subtitle="חיסכון של אלפי שקלים במעל 800 הוסטלים, טרקים, השכרת רכב וכרטיסי יציאה"
    >
      <div className="space-y-4">
        {/* Step Progress Indicator */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
          {[
            { num: 1, label: "1. פרטים וסלפי" },
            { num: 2, label: "2. תשלום מאובטח" },
            { num: 3, label: "3. כרטיס ה-VIP" },
          ].map((s) => (
            <div
              key={s.num}
              className={`rounded-lg border px-2 py-1.5 transition-colors ${
                step === s.num
                  ? "border-primary bg-primary text-primary-foreground"
                  : step > s.num
                  ? "border-nature/30 bg-nature-soft text-nature-soft-foreground"
                  : "border-border bg-muted/60 text-muted-foreground"
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {/* STEP 1: Traveler Details & Selfie */}
          {step === 1 && (
            <m.form
              key="step-1"
              initial={{ opacity: 0, x: direction * -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * 16 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onSubmit={(e) => {
                e.preventDefault();
                goToStep(2);
              }}
              className="space-y-3 text-start"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="mc-name-en"
                    className="block text-xs font-bold text-foreground"
                  >
                    שם מלא באנגלית כמו בדרכון *
                  </label>
                  <button
                    type="button"
                    onClick={handleFillDemoDetails}
                    className="cursor-pointer text-xs font-semibold text-primary hover:underline"
                  >
                    מילוי פרטי הדגמה
                  </button>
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
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm font-bold uppercase text-foreground placeholder:font-normal placeholder:normal-case placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="mc-phone"
                    className="block text-xs font-bold text-foreground"
                  >
                    טלפון נייד (לוואטסאפ) *
                  </label>
                  <input
                    id="mc-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="054-0000000"
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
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
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Selfie Upload + Live Preview */}
              <div className="space-y-2 rounded-xl border border-dashed border-primary/40 bg-primary-soft/40 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-extrabold text-foreground">
                    תמונת סלפי לכרטיס
                  </div>
                  <Badge variant="secondary">
                    ללא כובע וללא משקפיים
                  </Badge>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-card">
                    {selfiePreviewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={selfiePreviewUrl}
                        alt="תצוגה מקדימה של הסלפי"
                        width={48}
                        height={56}
                        className="h-full w-full object-cover"
                      />
                    ) : useDemoAvatar ? (
                      <div
                        className="flex h-full w-full flex-col items-center justify-center bg-primary-soft text-primary-soft-foreground"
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
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover">
                      <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>בחר סלפי מהטלפון / מצלמה</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {selfiePreviewUrl
                        ? "התמונה נטענה ותופיע על הכרטיס בשלב הבא."
                        : "העלו תמונת פנים ברורה מהנייד לצורך זיהוי בכרטיס הדיגיטלי."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Travel Insurance Option */}
              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-muted/50 p-2.5 text-xs">
                <input
                  type="checkbox"
                  checked={wantsInsurance}
                  onChange={(e) => setWantsInsurance(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-primary"
                />
                <span className="leading-snug text-foreground">
                  <strong>מעוניין/ת לקבל הצעה משתלמת לביטוח נסיעות לחו״ל</strong>{" "}
                  מותאם לתרמילאים בדרום ומרכז אמריקה.
                </span>
              </label>

              <p className="text-xs leading-snug text-muted-foreground">
                הפרטים והסלפי נשמרים באופן מאובטח להנפקת הכרטיס בלבד, בהתאם ל
                <Link
                  href="/privacy"
                  onClick={handleClose}
                  className="font-medium underline underline-offset-2 hover:text-foreground"
                >
                  מדיניות הפרטיות (תיקון 13)
                </Link>
                .
              </p>

              <Button
                type="submit"
                variant="accent"
                size="lg"
                className="w-full font-extrabold"
              >
                <span>
                  המשך לתשלום מאובטח (<Bdi>₪149</Bdi>)
                </span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
            </m.form>
          )}

          {/* STEP 2: Checkout */}
          {step === 2 && (
            <m.div
              key="step-2"
              initial={{ opacity: 0, x: direction * -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * 16 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="space-y-4 text-start"
            >
              <div className="space-y-2 rounded-xl border border-border bg-muted/50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-muted-foreground">
                    חבר מועדון (שם בדרכון):
                  </span>
                  <Bdi className="text-sm font-extrabold text-foreground">
                    {displayCardName}
                  </Bdi>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-muted-foreground">
                    תוקף חברות מלאה:
                  </span>
                  <span className="text-xs font-bold text-foreground">
                    שנה מלאה (עד <Bdi>{validThru}</Bdi>)
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-border pt-2">
                  <span className="text-sm font-extrabold text-foreground">
                    סה״כ לתשלום חד-פעמי:
                  </span>
                  <Bdi className="text-lg font-extrabold text-primary">
                    ₪149
                  </Bdi>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-foreground">
                  בחר אמצעי תשלום:
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "bit" as const, label: "Bit (ביט)" },
                    { id: "apple" as const, label: "Apple / G-Pay" },
                    { id: "card" as const, label: "אשראי" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={paymentMethod === m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      className={`min-h-11 cursor-pointer rounded-lg border px-2 py-2.5 text-xs font-bold transition ${
                        paymentMethod === m.id
                          ? "border-primary bg-primary-soft text-primary-soft-foreground"
                          : "border-border bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-accent-soft-border bg-accent-soft p-3 text-xs leading-relaxed text-accent-soft-foreground">
                תשלום מאובטח (<Bdi>Bit / Apple Pay / Google Pay</Bdi> / אשראי).
                לאחר אישור תמונת הסלפי, הכרטיס הדיגיטלי נשלח למייל תוך עד{" "}
                <Bdi>2</Bdi> ימי עסקים.
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => goToStep(1)}
                  className="px-4"
                >
                  חזרה
                </Button>
                <Button
                  type="button"
                  variant="default"
                  size="lg"
                  onClick={() => goToStep(3)}
                  className="flex-1 font-extrabold"
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>אישור והנפקת כרטיס VIP</span>
                </Button>
              </div>
            </m.div>
          )}

          {/* STEP 3: Faithful MUCHI VIP Member Card Preview */}
          {step === 3 && (
            <m.div
              key="step-3"
              initial={{ opacity: 0, x: direction * -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * 16 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="space-y-4 text-center"
            >
              <div className="inline-flex items-center gap-1.5 rounded-md border border-nature/25 bg-nature-soft px-3 py-1 text-xs font-bold text-nature-soft-foreground">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>הכרטיס הדיגיטלי שלך מוכן לשימוש!</span>
              </div>

              {/* Interactive VIP Member Card Replica — Unified Brand Deep Navy + Refined Gold */}
              <div style={{ perspective: 900 }} className="mx-auto w-full max-w-[420px]">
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

                        {/* Clean gold verified seal */}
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
                            10%–25% OFF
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

              <div className="rounded-xl border border-border bg-muted/60 p-3 text-start text-xs leading-relaxed text-muted-foreground">
                <ShieldCheck
                  className="me-1 inline h-4 w-4 text-nature"
                  aria-hidden="true"
                />
                שמרו את הכרטיס לגלריה להצגה בקבלה גם ללא קליטה בהרים ובטרקים.
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="default"
                  disabled={downloading}
                  onClick={handleDownloadCard}
                  className="flex-1"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {downloading
                      ? "מייצר תמונת PNG..."
                      : savedNotice
                      ? "נשמר בגלריה לשימוש אופליין! ✓"
                      : "שמור כרטיס לגלריה בנייד"}
                  </span>
                </Button>
                <Button type="button" variant="outline" onClick={handleClose}>
                  סיום וחזרה להטבות
                </Button>
              </div>

              {savedNotice && (
                <p className="flex items-center justify-center gap-1 text-xs font-bold text-nature">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>הכרטיס נשמר במכשיר באיכות גבוהה לשימוש אופליין!</span>
                </p>
              )}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </NativeDialog>
  );
}
