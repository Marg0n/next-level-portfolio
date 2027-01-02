import DashboardSidebar from "@/components/modules/dashboard/DashboardSidebar";
import { verifyAdmin } from "@/lib/verifyAdmin";
import { redirect } from "next/navigation";
import React from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  //* Verify Admin
  const admin = await verifyAdmin();

  if (!admin) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-slate-900">
      {/* Sidebar */}
      <DashboardSidebar />
      <section className="flex-1 p-6 overflow-auto">
        <main className="">{children}</main>
      </section>
    </div>
  );
};

export default DashboardLayout;
