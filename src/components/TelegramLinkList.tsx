import { disconnectTelegramAction } from "@/app/(dashboard)/settings/actions";
import { TelegramLink } from "@/types/telegram";

type TelegramLinkListProps = {
  links: TelegramLink[];
};

const dateFormatter = new Intl.DateTimeFormat("en-MY", {
  dateStyle: "medium",
  timeZone: "Asia/Kuala_Lumpur",
});

function getLinkLabel(link: TelegramLink) {
  if (link.telegram_username) {
    return `@${link.telegram_username}`;
  }

  const name = [link.first_name, link.last_name].filter(Boolean).join(" ");

  return name || `Chat ${link.chat_id}`;
}

export default function TelegramLinkList({ links }: TelegramLinkListProps) {
  if (links.length === 0) {
    return (
      <p className="mt-4 text-sm text-gray-500">
        No Telegram chat is linked yet.
      </p>
    );
  }

  return (
    <ul className="mt-4 divide-y rounded border">
      {links.map((link) => (
        <li
          key={link.id}
          className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-medium text-gray-900">
              {getLinkLabel(link)}
            </p>

            <p className="text-sm text-gray-500">
              Linked {dateFormatter.format(new Date(link.linked_at))}
            </p>
          </div>

          <form action={disconnectTelegramAction}>
            <input type="hidden" name="id" value={link.id} />

            <button
              type="submit"
              className="rounded border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              Disconnect
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}
