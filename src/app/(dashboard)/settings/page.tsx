import { redirect } from "next/navigation";
import TelegramLinkCard from "@/components/TelegramLinkCard";
import { createClient } from "@/lib/supabase/server";
import { getTelegramAccount } from "@/lib/telegram/accounts";

export default async function SettingsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const accountResult = await getTelegramAccount()
    .then((account) => ({ account, hasSetupError: false }))
    .catch(() => ({ account: null, hasSetupError: true }));

  return (
    <>
      <h2 className="text-3xl font-bold">Settings</h2>

      <p className="mt-2 text-gray-600">
        Manage integrations for your account.
      </p>

      {accountResult.hasSetupError ? (
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <h3 className="text-lg font-semibold">
            Telegram table setup required
          </h3>

          <p className="mt-2">
            Run the telegram_accounts migration from supabase/migrations
            before linking Telegram.
          </p>
        </div>
      ) : (
        <TelegramLinkCard
          linkedUsername={accountResult.account?.telegram_username ?? null}
          linkedAt={accountResult.account?.linked_at ?? null}
        />
      )}
    </>
  );
}
