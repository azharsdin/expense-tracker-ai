"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { createTelegramLinkCodeAction } from "@/app/(dashboard)/settings/actions";
import { initialTelegramLinkCodeState } from "@/app/(dashboard)/settings/form-state";

type TelegramLinkCodeCardProps = {
  hasLinks: boolean;
};

export default function TelegramLinkCodeCard({
  hasLinks,
}: TelegramLinkCodeCardProps) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    createTelegramLinkCodeAction,
    initialTelegramLinkCodeState,
  );

  return (
    <div className="mt-6">
      <form action={formAction}>
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-5 py-3 font-medium text-white disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {pending
            ? "Generating..."
            : hasLinks
              ? "Link another chat"
              : "Connect Telegram"}
        </button>
      </form>

      {state.status === "error" && (
        <p className="mt-3 text-sm font-medium text-red-600">
          {state.message}
        </p>
      )}

      {state.status === "success" && state.code && (
        <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50 p-4 text-gray-800">
          {state.deepLink ? (
            <p>
              <a
                href={state.deepLink}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-blue-700 underline"
              >
                Open the bot in Telegram
              </a>{" "}
              and tap Start, or send it this message:
            </p>
          ) : (
            <p>Send this message to the bot in a private chat:</p>
          )}

          <p className="mt-3 font-mono text-2xl font-bold tracking-widest text-gray-900">
            /link {state.code}
          </p>

          {state.expiresAt && (
            <p className="mt-3 text-sm text-gray-600">
              The code works once and expires at{" "}
              {new Date(state.expiresAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
              .
            </p>
          )}

          <button
            type="button"
            onClick={() => router.refresh()}
            className="mt-3 text-sm font-medium text-blue-700 hover:underline"
          >
            Done linking? Refresh
          </button>
        </div>
      )}
    </div>
  );
}
