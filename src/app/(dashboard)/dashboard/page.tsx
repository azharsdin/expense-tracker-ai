import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <>
      <h2 className="text-3xl font-bold">
        Welcome back 👋
      </h2>

      <p className="mt-2 text-gray-600">
        Signed in as <strong>{user.email}</strong>
      </p>

      <div className="mt-8 rounded-lg border bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold">
          Expense Summary
        </h3>

        <p className="mt-4 text-3xl font-bold">
          RM 0.00
        </p>

        <p className="mt-2 text-gray-500">
          No expenses yet.
        </p>
      </div>
    </>
  );
}