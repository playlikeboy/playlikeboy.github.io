import { dayOf, monthOf, shortDate } from "@/lib/dates";

/** A green mile marker with a day on it. The year is in the group heading and the datetime. */
export function DatePlate({ date }: { date: string }) {
  return (
    <time dateTime={date} title={shortDate(date)} className="date-plate">
      <span>{monthOf(date).replace("Sept", "Sep")}</span>
      <b>{dayOf(date)}</b>
    </time>
  );
}
