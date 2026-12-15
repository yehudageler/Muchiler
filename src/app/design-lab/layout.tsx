import type { Metadata } from "next";
import {
  Assistant,
  Fredoka,
  Frank_Ruhl_Libre,
  IBM_Plex_Sans_Hebrew,
  Suez_One,
} from "next/font/google";

const frankRuhl = Frank_Ruhl_Libre({
  weight: ["700", "900"],
  variable: "--font-frank-ruhl",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const suezOne = Suez_One({
  weight: "400",
  variable: "--font-suez-one",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans_Hebrew({
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const fredoka = Fredoka({
  weight: ["600", "700"],
  variable: "--font-fredoka",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const assistant = Assistant({
  weight: ["400", "600", "700"],
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "מעבדת העיצוב (גל 3)",
  robots: { index: false, follow: false },
};

export default function DesignLabLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  if (process.env.NODE_ENV === "production") {
    return <>{children}</>;
  }

  const fontVariables = [
    frankRuhl.variable,
    suezOne.variable,
    ibmPlex.variable,
    fredoka.variable,
    assistant.variable,
  ].join(" ");

  return (
    <div dir="rtl" className={fontVariables}>
      {children}
    </div>
  );
}
