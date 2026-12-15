import { notFound } from "next/navigation";
import { DesignLabClient } from "@/components/design-lab/DesignLabClient";

export default async function DesignLabPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>;
}) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const { theme } = await searchParams;
  const initial = Array.isArray(theme) ? theme[0] : theme;
  return <DesignLabClient initialTheme={initial} />;
}
