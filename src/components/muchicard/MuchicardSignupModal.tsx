"use client";

import * as React from "react";
import {
  ArrowLeft,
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
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [fullNameEn, setFullNameEn] = React.useState("DAVE HUCKER");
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

  const handleClose = React.useCallback(() => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setSavedNotice(false);
    }, 200);
  }, [onClose]);

  const displayCardName =
    fullNameEn.trim().toUpperCase() || "ISRAELI TRAVELER";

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
      ? "הארכת תוקף מוצ׳יקארד (149 ₪ לשנה)"
      : "הצטרפות למועדון מוצ׳יקארד (149 ₪ לשנה)";

  return (
    <NativeDialog
      open={open}
      onClose={handleClose}
      title={modalTitle}
      subtitle="חיסכון של אלפי שקלים ב-800+ הוסטלים, טרקים, השכרת רכב וכרטיסי יציאה"
    >
      <div className="space-y-5">
        {/* Step Progress Indicator */}
        <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
          {[
            { num: 1, label: "1. פרטים וסלפי" },
            { num: 2, label: "2. תשלום (Grow)" },
            { num: 3, label: "3. כרטיס ה-VIP שלך" },
          ].map((s) => (
            <div
              key={s.num}
              className={`rounded-xl py-1.5 px-2 border transition ${
                step === s.num
                  ? "border-primary bg-primary text-primary-foreground"
                  : step > s.num
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : "border-border bg-muted/50 text-muted-foreground"
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>

        {/* STEP 1: Exact fields from muchicard-signup.html */}
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="space-y-3.5 text-start"
          >
            <div className="space-y-1">
              <label
                htmlFor="mc-name-en"
                className="block text-xs font-bold text-foreground"
              >
                שם מלא באנגלית כמו בדרכון *
              </label>
              <input
                id="mc-name-en"
                type="text"
                required
                autoComplete="name"
                dir="ltr"
                value={fullNameEn}
                onChange={(e) => setFullNameEn(e.target.value)}
                placeholder="e.g. OMER COHEN"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm font-bold uppercase text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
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
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Selfie Upload + Live Preview */}
            <div className="rounded-2xl border border-dashed border-primary/40 bg-primary-soft/30 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-foreground">
                  צירוף תמונת סלפי ברורה של הפנים *
                </div>
                <Badge variant="secondary">ללא כובע / משקפי שמש</Badge>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                  {selfiePreviewUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={selfiePreviewUrl}
                      alt="תצוגה מקדימה של הסלפי"
                      className="h-full w-full object-cover"
                    />
                  ) : useDemoAvatar ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-b from-sky-100 to-sky-200 text-sky-900">
                      <UserCheck className="h-6 w-6" aria-hidden="true" />
                      <span className="text-[9px] font-bold">סלפי דמו</span>
                    </div>
                  ) : (
                    <Camera
                      className="h-5 w-5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="flex-1 space-y-1.5">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground hover:bg-primary-hover transition">
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>בחר סלפי מהטלפון / מצלמה</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  <p className="text-[11px] text-muted-foreground">
                    {selfiePreviewUrl
                      ? "התמונה נטענה! תופיע על הכרטיס בשלב 3."
                      : "אפשר להעלות תמונה אמיתית מהנייד או להמשיך מיד עם תמונת הדמו."}
                  </p>
                </div>
              </div>
            </div>

            {/* Real Insurance Lead-Gen Checkbox from muchicard-signup.html */}
            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-muted/40 p-3 text-xs">
              <input
                type="checkbox"
                checked={wantsInsurance}
                onChange={(e) => setWantsInsurance(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-primary rounded"
              />
              <span className="text-foreground leading-relaxed">
                <strong>מעוניין/ת לקבל הצעה משתלמת לביטוח נסיעות לחו״ל</strong>{" "}
                מותאם לתרמילאים בדרום ומרכז אמריקה.
              </span>
            </label>

            <Button
              type="submit"
              variant="accent"
              size="lg"
              className="w-full font-extrabold"
            >
              <span>המשך לתשלום מאובטח (149 ₪)</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>
        )}

        {/* STEP 2: Simulated Grow (Meshulam) Checkout */}
        {step === 2 && (
          <div className="space-y-4 text-start">
            <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground">
                  חבר מועדון (שם בדרכון):
                </span>
                <span
                  dir="ltr"
                  className="text-sm font-extrabold text-foreground"
                >
                  {displayCardName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground">
                  תוקף חברות מלאה:
                </span>
                <span className="text-xs font-bold text-foreground">
                  שנה מלאה (עד {validThru})
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-2">
                <span className="text-sm font-extrabold text-foreground">
                  סה״כ לתשלום חד-פעמי:
                </span>
                <span className="text-lg font-extrabold text-primary">
                  149 ₪
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-foreground">
                בחר אמצעי תשלום (הדמיית מסוף Grow / משולם הקיים של מוצ׳ילר):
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
                    className={`rounded-xl border py-2.5 px-2 text-xs font-extrabold transition cursor-pointer ${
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

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-950 leading-relaxed">
              <strong>איך זה משדרג את העבודה שלכם באתר האמיתי?</strong> במקום
              שהמטייל ישלח טופס לחוד וישלם ב-Grow לחוד, התשלום מחובר אוטומטית
              לטופס באמצעות <code dir="ltr">Webhook</code> — ללא הצלבת מיילים
              ידנית!
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="px-4"
              >
                חזרה
              </Button>
              <Button
                type="button"
                variant="default"
                size="lg"
                onClick={() => setStep(3)}
                className="flex-1 font-extrabold"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>בצע הדמיית תשלום והנפק כרטיס VIP</span>
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Faithful Upgraded MUCHI Card (Matching CardSample.jpg!) */}
        {step === 3 && (
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-900">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>הכרטיס הדיגיטלי מוכן (נאמן לעיצוב CardSample המקורי!)</span>
            </div>

            {/* Visual Replica of Muchiler's Royal-Blue & Gold VIP Card */}
            <div
              dir="ltr"
              className="relative mx-auto aspect-[522/327] w-full max-w-[420px] overflow-hidden rounded-2xl border-2 border-[#1e4b8f] bg-linear-to-br from-[#2962b8] via-[#1b468c] to-[#0e2956] p-3 sm:p-4 text-white shadow-xl select-none"
            >
              {/* Decorative wave circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -end-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 start-10 h-44 w-44 rounded-full bg-sky-400/15 blur-md"
              />

              <div className="relative z-10 grid h-full grid-cols-12 gap-2.5 sm:gap-3 items-center">
                {/* Left Column: Traveler Selfie + Security Seal + ORIGINAL Stamp */}
                <div className="col-span-4 flex flex-col items-center justify-between h-full py-0.5">
                  <div className="text-[7px] font-bold tracking-wider text-sky-200 uppercase whitespace-nowrap">
                    INTL MEMBERSHIP ID
                  </div>

                  <div className="relative h-24 sm:h-32 w-full overflow-hidden rounded-xl border-2 border-white/80 bg-slate-800 shadow-md">
                    {selfiePreviewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={selfiePreviewUrl}
                        alt={displayCardName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center pb-4 bg-linear-to-b from-sky-200 to-sky-400 text-slate-900">
                        <UserCheck className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
                        <span className="mt-0.5 px-1.5 text-[8px] sm:text-[9px] font-extrabold whitespace-nowrap">
                          VERIFIED
                        </span>
                      </div>
                    )}

                    {/* Holographic security starburst badge */}
                    <span className="absolute end-1 top-1 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-linear-to-tr from-amber-300 via-emerald-300 to-sky-300 text-[7px] font-black text-slate-950 shadow">
                      ✓
                    </span>

                    {/* Diagonal red ORIGINAL stamp */}
                    <span className="absolute bottom-1.5 inset-x-1 -rotate-6 rounded border border-rose-500 bg-rose-600/90 py-0.5 text-center text-[8px] font-black tracking-widest text-white shadow">
                      ORIGINAL
                    </span>
                  </div>

                  <div className="text-start w-full pt-0.5">
                    <div className="text-[7px] text-sky-200">VALID THRU</div>
                    <div className="text-xs font-black tracking-wider text-amber-300 whitespace-nowrap">
                      ► {validThru}
                    </div>
                  </div>
                </div>

                {/* Right Column: MUCHI Card Gold Ribbon + Member Name + MUCHILER Mark */}
                <div className="col-span-8 min-w-0 flex h-full flex-col justify-between text-start py-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <div className="inline-flex items-center gap-1 whitespace-nowrap">
                      <span className="inline-block rounded-md bg-white/15 px-1.5 py-0.5 text-xs sm:text-base font-black tracking-wider text-white">
                        MUCHI
                      </span>
                      <span className="inline-block rounded bg-[#f6c915] px-1.5 py-0.5 text-[10px] sm:text-xs font-black uppercase tracking-wide text-slate-950 shadow-xs">
                        CARD
                      </span>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white/15 px-1.5 py-0.5 text-[7.5px] sm:text-[9px] font-bold text-amber-300">
                      <Globe className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0" aria-hidden="true" />
                      <span>LATAM CLUB</span>
                    </span>
                  </div>

                  <div className="my-auto space-y-1 pt-1">
                    <div className="truncate text-[clamp(0.95rem,4.2vw,1.25rem)] font-black tracking-wide text-white drop-shadow">
                      {displayCardName}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-extrabold tracking-widest text-sky-200">
                      VIP MEMBER CARD
                    </div>
                    <div className="inline-flex max-w-full flex-wrap items-center gap-x-1 rounded bg-white px-2 py-0.5 text-[9px] sm:text-[10px] font-extrabold text-slate-950">
                      <span>Official Muchiler Member •</span>
                      <span className="whitespace-nowrap">10%–25% OFF</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-1.5 text-[9px] sm:text-[10px]">
                    <span className="whitespace-nowrap text-sky-200/90">
                      Show at reception
                    </span>
                    <span className="whitespace-nowrap font-black tracking-wider text-white/90">
                      MUCHILER.CO.IL
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-muted/50 p-3 text-xs text-muted-foreground text-start leading-relaxed">
              <ShieldCheck
                className="inline h-4 w-4 text-emerald-700 me-1"
                aria-hidden="true"
              />
              <strong>חיסכון אדיר לצוות מוצ׳ילר:</strong> לאחר אישור הסלפי בלחיצה
              אחת בלוח הניהול (<code dir="ltr">/admin</code>), המערכת מייצרת
              אוטומטית את קובץ התמונה הזה ושולחת אותו למייל ולוואטסאפ של המטייל —
              זמין בגלריה גם ללא קליטה בהרים!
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
              <p className="flex items-center justify-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>קובץ PNG ברזולוציית Retina ירד למכשיר לשימוש אופליין!</span>
              </p>
            )}
          </div>
        )}
      </div>
    </NativeDialog>
  );
}
