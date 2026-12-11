import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "לוח ניהול",
  robots: { index: false, follow: false },
};

export default function AdminPreviewPage() {
  // Blocked until Payload CMS v3 takes over /admin
  notFound();
}
