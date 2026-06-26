import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-10 shadow-lg">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900">Expense Tracker AI</h1>
          <p className="mt-4 text-lg text-gray-600">
            Track expenses, analyse spending, and receive AI-powered financial insights.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="rounded-lg bg-black px-6 py-3 text-center font-medium text-white hover:bg-gray-800"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg border border-gray-300 px-6 py-3 text-center font-medium text-gray-600 hover:bg-gray-100"
          >
            Create Account
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border p-4">
            <h2 className="font-semibold">💰 Expense Tracking</h2>
            <p className="mt-2 text-sm text-gray-600">Record and organise daily expenses.</p>
          </div>

          <div className="rounded-lg border p-4">
            <h2 className="font-semibold">📊 Analytics</h2>
            <p className="mt-2 text-sm text-gray-600">Visualise spending by category and month.</p>
          </div>

          <div className="rounded-lg border p-4">
            <h2 className="font-semibold">🤖 AI Insights</h2>
            <p className="mt-2 text-sm text-gray-600">Receive personalised spending recommendations.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
