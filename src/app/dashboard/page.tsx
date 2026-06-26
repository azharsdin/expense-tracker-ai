import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import LogoutButton from "@/components/auth/LogoutButton";

<div className="flex items-center justify-between">
  <h1 className="text-3xl font-bold">
    Expense Tracker Dashboard
  </h1>

  <LogoutButton />
</div>

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
 <main className="mx-auto mt-20 max-w-3xl p-6">
  <div className="flex items-center justify-between">
    <h1 className="text-3xl font-bold">
      Expense Tracker Dashboard
    </h1>
    <LogoutButton />
  </div>
  <p className="mt-4">
    Welcome <strong>{user.email}</strong>
  </p>
  <div className="mt-8 rounded border p-6">
    <h2 className="text-xl font-semibold">Expense Summary</h2>
    <p className="mt-4 text-3xl font-bold">RM 0.00</p>
    <p className="mt-2 text-gray-500">
      No expenses yet.
    </p>
  </div>
</main>
  );
}