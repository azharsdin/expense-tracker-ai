export function getCurrentMonthKey() {
  return getMonthKey(new Date());
}

export function getRecentMonthKeys(count: number) {
  const now = new Date();

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - index, 1);

    return getMonthKey(date);
  }).reverse();
}

export function getMonthKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
}

export function formatMonthKey(monthKey: string) {
  const [year, month] = monthKey.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);

  return date.toLocaleString("en-MY", {
    month: "long",
    year: "numeric",
  });
}

const DEFAULT_TIMEZONE = "Asia/Kuala_Lumpur";

export function getAppTimeZone() {
  return process.env.APP_TIMEZONE || DEFAULT_TIMEZONE;
}

/** Returns today's date as YYYY-MM-DD in the given IANA time zone. */
export function getDateKeyInTimeZone(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
