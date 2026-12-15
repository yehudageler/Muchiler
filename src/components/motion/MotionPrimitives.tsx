"use client";

import * as React from "react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  type HTMLMotionProps,
} from "motion/react";
import * as m from "motion/react-m";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
};

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.22, ease: EASE_OUT }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

export interface FadeInSectionProps
  extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  delay?: number;
}

export function FadeInSection({
  children,
  className,
  delay = 0,
  ...props
}: FadeInSectionProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.32, ease: EASE_OUT, delay }}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}

export interface VipSheenTriggerProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}

export function VipSheenTrigger({
  children,
  className,
  immediate = false,
}: VipSheenTriggerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(immediate);

  React.useEffect(() => {
    if (immediate || active) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, active]);

  return (
    <div
      ref={containerRef}
      data-sheen={active ? "active" : "idle"}
      className={className}
    >
      {children}
    </div>
  );
}

export interface CopyFeedbackIconProps {
  copied: boolean;
  className?: string;
  copyClassName?: string;
  checkClassName?: string;
}

export function CopyFeedbackIcon({
  copied,
  className,
  copyClassName,
  checkClassName,
}: CopyFeedbackIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <m.span
            key="check"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="inline-flex items-center justify-center"
          >
            <Check className={cn("h-3.5 w-3.5 text-nature", checkClassName)} />
          </m.span>
        ) : (
          <m.span
            key="copy"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="inline-flex items-center justify-center"
          >
            <Copy className={cn("h-3.5 w-3.5", copyClassName)} />
          </m.span>
        )}
      </AnimatePresence>
    </span>
  );
}

import { Bdi } from "@/components/ui/bdi";

export { Bdi };
