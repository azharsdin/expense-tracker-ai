import { redirect } from "next/navigation";
import TelegramLinkList from "@/components/TelegramLinkList";
import TelegramLinkCodeCard from "@/components/TelegramLinkCodeCard";
import { createClient } from "@/lib/supabase/server";
import { getTelegramLinks } from "@/lib/telegram-links";

export default async function SettingsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const linkResult = await getTelegramLinks()
    .then((links) => ({ links, hasSetupError: false }))
    .catch(() => ({ links: [], hasSetupError: true }));

  return (
    <>
      <h2 className="text-3xl font-bold">Settings</h2>

      <p className="mt-2 text-gray-600">
        Manage connected apps for your account.
      </p>

      <section className="mt-6 rounded-lg border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900">Telegram</h3>

        <p className="mt-1 text-gray-600">
          Log expenses by messaging the bot, for example{" "}
          <code className="rounded bg-gray-100 px-1">/expense 12.50 food lunch</code>.
        </p>

        {linkResult.hasSetupError ? (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">
            Create the Supabase Telegram tables from docs before linking a chat.
          </div>
        ) : (
          <>
            <TelegramLinkList links={linkResult.links} />

            <TelegramLinkCodeCard hasLinks={linkResult.links.length > 0} />
          </>
        )}
      </section>
    </>
  );
}
