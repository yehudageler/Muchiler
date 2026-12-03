"use client";

import * as React from "react";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  type HTMLMotionProps,
} from "motion/react";
import * as m from "motion/react-m";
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

export function Bdi({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <bdi dir="ltr" className={cn("tabular-nums", className)} {...props}>
      {children}
    </bdi>
  );
}
