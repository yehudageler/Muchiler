import Link from "next/link";
import { Compass, Globe2, CreditCard, Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl text-balance">
            העמוד שביקשתם יצא לטרק ולא נמצא
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            ייתכן שהקישור שגוי או שהעמוד עבר למקום חדש. אפשר להמשיך מכאן ישירות
            למדריכי המדינות, להטבות מוצ׳יקארד או לכלים לטיול.
          </p>
        </div>

        <Card className="p-4 text-start space-y-3">
          <div className="text-xs font-bold text-muted-foreground">
            לאן תרצו להמשיך?
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/countries/peru"
              className="flex items-center gap-2 rounded-lg border border-border bg-background p-2.5 text-xs font-bold text-foreground hover:bg-muted transition"
            >
              <Compass
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>מדריך פרו המלא</span>
            </Link>
            <Link
              href="/countries"
              className="flex items-center gap-2 rounded-lg border border-border bg-background p-2.5 text-xs font-bold text-foreground hover:bg-muted transition"
            >
              <Globe2
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>כל 27 המדינות</span>
            </Link>
            <Link
              href="/muchicard"
              className="flex items-center gap-2 rounded-lg border border-border bg-background p-2.5 text-xs font-bold text-foreground hover:bg-muted transition"
            >
              <CreditCard
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>מועדון מוצ׳יקארד</span>
            </Link>
            <Link
              href="/tools"
              className="flex items-center gap-2 rounded-lg border border-border bg-background p-2.5 text-xs font-bold text-foreground hover:bg-muted transition"
            >
              <Wrench
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>כלים וקודי הנחה</span>
            </Link>
          </div>
        </Card>

        <div>
          <Link
            href="/"
            className={buttonVariants({
              size: "lg",
              className: "w-full sm:w-auto font-extrabold",
            })}
          >
            חזרה לדף הבית של מוצ׳ילר
          </Link>
        </div>
      </div>
    </div>
  );
}
