"use client";

import { useActionState } from "react";
import {
  createTelegramLinkCodeAction,
  unlinkTelegramAction,
} from "@/app/(dashboard)/settings/actions";
import { initialTelegramLinkState } from "@/app/(dashboard)/settings/form-state";

type TelegramLinkCardProps = {
  linkedUsername: string | null;
  linkedAt: string | null;
};

export default function TelegramLinkCard({
  linkedUsername,
  linkedAt,
}: TelegramLinkCardProps) {
  const [state, formAction, pending] = useActionState(
    createTelegramLinkCodeAction,
    initialTelegramLinkState,
  );

  const isLinked = linkedAt !== null;

  return (
    <section className="mt-6 rounded-lg border bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900">Telegram</h3>

      <p className="mt-2 text-gray-600">
        Log expenses by messaging the bot, for example{" "}
        <code className="rounded bg-gray-100 px-1">12.50 food lunch</code>.
      </p>

      {isLinked ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded border border-green-200 bg-green-50 p-4">
          <p className="text-green-900">
            Linked{linkedUsername ? ` to @${linkedUsername}` : ""} since{" "}
            {new Date(linkedAt).toLocaleDateString("en-MY")}.
          </p>

          <form action={unlinkTelegramAction}>
            <button
              type="submit"
              className="rounded border border-red-300 px-4 py-2 font-medium text-red-700 hover:bg-red-50"
            >
              Unlink
            </button>
          </form>
        </div>
      ) : (
        <p className="mt-4 text-gray-700">Not linked.</p>
      )}

      <form action={formAction} className="mt-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {pending
            ? "Generating..."
            : isLinked
              ? "Link a different chat"
              : "Generate link code"}
        </button>
      </form>

      {state.status === "error" && (
        <p className="mt-4 text-red-700">{state.message}</p>
      )}

      {state.status === "success" && state.linkCode && (
        <div className="mt-4 rounded border border-blue-200 bg-blue-50 p-4 text-blue-900">
          <p>
            Send this to the bot:{" "}
            <code className="rounded bg-white px-2 py-1 font-mono">
              /start {state.linkCode}
            </code>
          </p>

          {state.botLink && (
            <p className="mt-2">
              Or{" "}
              <a
                href={state.botLink}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline"
              >
                open the bot in Telegram
              </a>
              .
            </p>
          )}

          <p className="mt-2 text-sm">{state.message}</p>
        </div>
      )}
    </section>
  );
}
