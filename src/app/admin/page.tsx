import type { Metadata } from "next";
import { getDemoAdminApplications } from "@/lib/data";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "לוח ניהול לצוות מוצ׳ילר (הדגמה)",
  description:
    "מרכז השליטה של צוות מוצ׳ילר: אישור סלפי בלחיצה, ניהול הטבות מוצ׳יקארד, עריכת מדריכי מדינות ומגן SEO להסבת Joomla.",
  robots: { index: false, follow: false },
};

export default async function AdminPreviewPage() {
  const applications = await getDemoAdminApplications();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <AdminDashboardClient initialApplications={applications} />
    </div>
  );
}
