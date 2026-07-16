import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login?error=Please+sign+in+to+access+admin");
  }

  if (!session.isAdmin) {
    redirect("/?error=Unauthorized");
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <AdminSidebar user={session} />
      <main className="flex-1 ml-64 p-8">{children}</main>
    </div>
  );
}
