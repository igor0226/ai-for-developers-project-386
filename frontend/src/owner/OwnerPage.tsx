import MeetingTypesPage from "./MeetingTypesPage";

export default function OwnerPage() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
        <a className="text-sm font-semibold tracking-tight sm:text-base" href="/">
          Календарь звонков
        </a>
        <a className="text-sm font-medium text-primary hover:text-primary/80" href="/booking">
          Страница гостя
        </a>
      </header>
      <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <MeetingTypesPage />
      </main>
    </div>
  );
}
