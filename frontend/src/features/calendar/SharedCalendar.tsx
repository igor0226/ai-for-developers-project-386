export type CalendarEntry = {
  id: string;
  label: string;
  startTime: string;
  endTime?: string;
};

export type CalendarDate = {
  date: string;
  entries: CalendarEntry[];
};

type CalendarData = {
  dates: CalendarDate[];
};

type GuestCalendarProps = CalendarData & {
  mode: "guest";
  selectedDate: string | null;
  selectedEntryId: string | null;
  onDateSelect: (date: string) => void;
  onEntrySelect: (entry: CalendarEntry) => void;
};

type OwnerCalendarProps = CalendarData & {
  mode: "owner";
};

type SharedCalendarProps = GuestCalendarProps | OwnerCalendarProps;

function formatCalendarDate(
  date: string,
  {
    includeYear = false,
    includeWeekday = false,
  }: { includeYear?: boolean; includeWeekday?: boolean } = {},
): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("ru-RU", {
    ...(includeWeekday ? { weekday: "long" } : {}),
    day: "numeric",
    month: "long",
    ...(includeYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function formatEntryCount(count: number): string {
  if (count === 0) {
    return "Нет свободных слотов";
  }
  return `${count} ${count === 1 ? "свободный слот" : "свободных слотов"}`;
}

function GuestCalendar({
  dates,
  selectedDate,
  selectedEntryId,
  onDateSelect,
  onEntrySelect,
}: GuestCalendarProps) {
  const selectedDay = dates.find((day) => day.date === selectedDate);

  return (
    <section aria-label="Даты и свободные слоты" className="mt-3">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {dates.map((day) => (
          <button
            aria-pressed={selectedDate === day.date}
            className={`rounded-xl border p-3 text-left transition ${
              selectedDate === day.date
                ? "border-primary bg-blue-50 text-primary ring-2 ring-primary/15"
                : "border-slate-200 bg-white hover:border-primary/50 hover:bg-slate-50"
            }`}
            key={day.date}
            onClick={() => onDateSelect(day.date)}
            type="button"
          >
            <span className="block text-sm font-medium capitalize">
              {formatCalendarDate(day.date, { includeWeekday: true })}
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">
              {formatEntryCount(day.entries.length)}
            </span>
          </button>
        ))}
      </div>

      {selectedDay ? (
        <div className="mt-6 border-t border-slate-100 pt-5">
          <h3 className="font-semibold capitalize">
            {formatCalendarDate(selectedDay.date, { includeWeekday: true })}
          </h3>
          {selectedDay.entries.length > 0 ? (
            <div aria-label="Свободные слоты" className="mt-3 flex flex-wrap gap-2">
              {selectedDay.entries.map((entry) => (
                <button
                  aria-pressed={selectedEntryId === entry.id}
                  className={`min-h-10 rounded-xl border px-4 text-sm font-semibold transition ${
                    selectedEntryId === entry.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-slate-300 bg-white hover:border-primary hover:text-primary"
                  }`}
                  key={entry.id}
                  onClick={() => onEntrySelect(entry)}
                  type="button"
                >
                  {entry.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

function OwnerCalendar({ dates }: Pick<SharedCalendarProps, "dates">) {
  return (
    <section aria-label="Предстоящие встречи" className="mt-10">
      <ol className="grid gap-4">
        {dates.map((day) => (
          <li
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
            key={day.date}
          >
            <h2 className="mb-3 text-sm font-medium capitalize text-muted-foreground">
              {formatCalendarDate(day.date, { includeYear: true })}
            </h2>
            <ol className="grid gap-3">
              {day.entries.map((entry) => (
                <li key={entry.id}>
                  <article className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-semibold tracking-tight">{entry.label}</h3>
                    <p className="text-sm font-medium tabular-nums">
                      {entry.startTime}–{entry.endTime}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SharedCalendar(props: SharedCalendarProps) {
  if (props.mode === "guest") {
    return <GuestCalendar {...props} />;
  }
  return <OwnerCalendar dates={props.dates} />;
}
