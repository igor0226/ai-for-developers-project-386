# Календарь звонков


[![hexlet-check](https://github.com/igor0226/ai-for-developers-project-386/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/igor0226/ai-for-developers-project-386/actions)

Разработайте совместно с ИИ сервис для бронирования календаря

Учебный проект Хекслета: https://ru.hexlet.io/programs/ai-for-developers
Как это должно работать: https://files.hexlet.app/a/2ipc5m

## Публичный стенд

[Открыть приложение](https://ai-for-developers-project-386-r7vb.onrender.com/)

## Стек

- Frontend: React, TypeScript, Vite, pnpm, shadcn/ui
- Backend: Java 25, Spring Boot, Gradle, JUnit
- Линтеры и форматирование: Oxlint, Oxfmt, Checkstyle
- Окружение: mise, Pitchfork daemons, hk
- API: TypeSpec → OpenAPI 3.1 → TypeScript SDK (`@hey-api/openapi-ts`)

## Установка

Предварительно установите [mise](https://mise.jdx.dev/installing-mise.html).

```bash
git clone https://github.com/igor0226/ai-for-developers-project-386.git
cd ai-for-developers-project-386
mise trust
mise install --locked
```

## Использование

### Локальная разработка

Инструменты и их версии задаются в `mise.toml` и `mise.lock`. После установки mise-хук установит JavaScript-зависимости. Если нужно повторить установку вручную:

```bash
mise run install
```

Запустить frontend и backend как фоновые процессы:

```bash
mise daemons start
```

Проверить состояние и остановить процессы:

```bash
mise daemons ls
mise daemons stop
```

Единая проверка проекта запускает линтеры, проверку типов, тесты, актуализацию API/SDK, smoke test и E2E:

```bash
mise run check
```

Проверка временно запускает daemons для smoke test. Для постоянной локальной разработки запускайте их отдельно командой `mise daemons start`; остановить процессы можно командой `mise daemons stop`.

Также доступны отдельные задачи:

```bash
mise run lint
mise run format
mise run typecheck
mise run test
mise run build
mise run generate
```

Чтобы установить Git-хуки для текущего клона:

```bash
hk install --mise
```

Git hook вызывает ту же команду `mise run check`, что и CI. В CI E2E-тесты запускаются против приложения, собранного и запущенного в Docker.

### Хранение данных

Приложение пока не использует постоянную базу данных. Расписание, типы встреч и бронирования хранятся только в памяти backend и удаляются при остановке или перезапуске приложения, в том числе при redeploy.

### Технический smoke test

Backend предоставляет `GET http://127.0.0.1:8081/health`. Frontend показывает результат запроса к этому endpoint через сгенерированный TypeScript SDK.

### Сценарий работы

В приложении есть один заранее заданный владелец календаря. Он задаёт своё расписание доступности, создаёт типы встреч с названием, описанием и длительностью и просматривает список предстоящих встреч всех типов.

Гость без регистрации выбирает тип встречи и смотрит свободные слоты в календаре на ближайшие 14 дней. Доступность слотов определяется расписанием владельца. Гость выбирает слот и бронирует встречу; длительность слота равна длительности выбранного типа встречи. Одно и то же время можно занять только один раз, независимо от типа встречи. После бронирования запись появляется в списке предстоящих встреч владельца.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
