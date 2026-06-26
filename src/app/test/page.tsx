export default function TestPage() {
  return (
    <main className="p-10">
      <h1>Environment Check</h1>

      <p>
        URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅" : "❌"}
      </p>

      <p>
        KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅" : "❌"}
      </p>
    </main>
  );
}