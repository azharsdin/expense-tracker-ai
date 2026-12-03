import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <h1 className="text-xl font-bold text-blue-600">
            Expense Tracker AI
          </h1>

          <LogoutButton />
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl gap-6 px-6 py-3">
          <Link
            href="/dashboard"
            className="font-medium text-gray-600 hover:text-blue-600"
          >
            Dashboard
          </Link>

          <Link
            href="/expenses"
            className="font-medium text-gray-600 hover:text-blue-600"
          >
            Expenses
          </Link>

          <Link
            href="/budgets"
            className="font-medium text-gray-600 hover:text-blue-600"
          >
            Budgets
          </Link>

          <Link
            href="/reports"
            className="font-medium text-gray-600 hover:text-blue-600"
          >
            Reports
          </Link>

          <Link
            href="/settings"
            className="font-medium text-gray-600 hover:text-blue-600"
          >
            Settings
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl p-6">
        {children}
      </main>
    </div>
  );
}
