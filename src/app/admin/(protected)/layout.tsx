import { redirect } from "next/navigation";

import { AdminNav } from "@/components/admin/AdminNav";
import { getCurrentAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login?next=/admin");
  }

  return <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[16rem_1fr]"><AdminNav email={admin.user.email ?? "Administrator"} /><main className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</main></div>;
}
