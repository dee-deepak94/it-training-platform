import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl border">
        <h1 className="text-3xl font-bold mb-4">
          Welcome, {session.user?.name}
        </h1>
        <p className="text-gray-600">
          Dashboard is protected and working ✅
        </p>
      </div>
    </main>
  );
}
