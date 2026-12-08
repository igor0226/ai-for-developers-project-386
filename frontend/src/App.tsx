import { useCallback, useEffect, useState } from "react";
import { CalendarDays, CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getHealth } from "@/generated/api";

type ApiStatus = "checking" | "available" | "unavailable";

async function requestApiHealth() {
  try {
    const { data } = await getHealth({ baseUrl: "", throwOnError: true });
    return data.status === "ok";
  } catch {
    return false;
  }
}

export default function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  const checkApi = useCallback(async () => {
    setApiStatus("checking");
    setApiStatus((await requestApiHealth()) ? "available" : "unavailable");
  }, []);

  useEffect(() => {
    let active = true;
    void requestApiHealth().then((isAvailable) => {
      if (active) {
        setApiStatus(isAvailable ? "available" : "unavailable");
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-6 py-12 text-foreground">
      <section className="w-full max-w-xl rounded-2xl border bg-card p-8 shadow-sm">
        <div className="mb-8 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <CalendarDays aria-hidden="true" />
        </div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">Каркас приложения</p>
        <h1 className="text-3xl font-semibold tracking-tight">Календарь звонков</h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          Frontend и backend готовы к дальнейшей разработке. Бизнес-функции пока не подключены.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button disabled={apiStatus === "checking"} onClick={checkApi} type="button">
            Перепроверить API
          </Button>
          <span
            aria-live="polite"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground"
          >
            {apiStatus === "checking" ? (
              <>
                <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                Проверяем подключение
              </>
            ) : apiStatus === "available" ? (
              <>
                <CheckCircle2 aria-hidden="true" className="size-4 text-emerald-600" />
                Backend доступен
              </>
            ) : (
              <>
                <CircleAlert aria-hidden="true" className="size-4 text-destructive" />
                Backend недоступен
              </>
            )}
          </span>
        </div>
      </section>
    </main>
  );
}
