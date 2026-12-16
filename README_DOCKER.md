# Docker / Compose для Dark Market

## Кратко что такое Docker
- **Docker Image**: шаблон (слои файлов + метаданные), из которого запускаются контейнеры.
- **Container**: запущенный экземпляр образа (процесс + изолированная файловая система, сеть, ресурсы).
- **Layer**: каждый шаг Dockerfile добавляет слой; одинаковые слои кешируются и переиспользуются.
- **Registry**: хранилище образов (Docker Hub, GitHub Container Registry).
- **Отличие от VM**: контейнеры делят ядро хост-ОС, запускаются быстрее, занимают меньше ресурсов; VM эмулирует целую ОС.

## Зачем использовать
- Одинаковая среда для разработки, тестов, продакшена.
- Быстрый старт без локальной установки Postgres.
- Лёгкая упаковка и доставка одного бинаря + ресурсов.

## Структура
- `Dockerfile` — мультистейдж сборка Go:
  - builder (golang:alpine) собирает бинарь
  - runtime (alpine) запускает минимально
- `docker-compose.yml` — два сервиса: `postgres` и `app`.
- Переменные подключения к БД: `DB_DSN` или компоненты `DB_HOST/DB_PORT/DB_USER/DB_PASS/DB_NAME`.

## Быстрый запуск
```powershell
# 1. Сборка и запуск инициализированного окружения
docker compose up -d --build

# 2. Проверка логов приложения
docker compose logs -f app

# 3. Открыть в браузере
http://localhost:1478/

# 4. Проверить БД статус
docker compose exec postgres pg_isready -U dark_admin

# 5. Зайти в psql внутрь контейнера
docker compose exec postgres psql -U dark_admin -d dark_market
```

## Миграции
Файлы миграций скопированы в образ (`/app/migrations`). Пока вручную:
```powershell
# Применить все .sql в порядке
for %f in (backend\db\migrations\*.sql) do docker compose exec postgres psql -U dark_admin -d dark_market -f "/app_src/backend/db/migrations/%~nxf"
```
(Для PowerShell адаптируйте, либо установите утилиту миграций/написать скрипт.)

Проще — запускать локально до сборки образа: приложение просто ожидает готовую схему.

## Добавление товара (админ)
1. `docker compose up` — сервисы подняты.
2. Откройте `/auth/sign-in` и войдите как `admin@mail.ru` / `admin1234`.
3. Откройте `/admin`, заполните форму — новый товар сразу появится на `/shop` (при перезагрузке).

## Полезные команды
```powershell
# Остановить
docker compose down

# Остановить с очисткой volume
docker compose down -v

# Пересобрать образ приложения после изменений
docker compose build app

# Посмотреть контейнеры
docker ps

# Зайти внутрь контейнера приложения (sh)
docker compose exec app sh
```

## Типичные вопросы собеседования (краткие ответы)
- Чем отличаются контейнеры от виртуальных машин? — Контейнеры разделяют ядро, быстрее стартуют, меньше оверхед.
- Что такое образ? — Immutable слоистый шаблон; контейнер — его запущенный экземпляр.
- COPY vs ADD? — `COPY` просто копирует; `ADD` умеет распаковывать архивы и забирать из URL (часто предпочитают `COPY`).
- Multi-stage build зачем? — Чтобы финальный образ был маленьким (без компилятора и лишних зависимостей).
- Как передать секреты? — Через env vars, Docker secrets, внешние менеджеры (Vault, AWS SSM).
- Как масштабировать? — docker compose для dev; в проде orchestration: Kubernetes, Swarm, Nomad.

## Дальше
- Добавить автоматические миграции (entrypoint скрипт или миграционный инструмент).
- Ввести HEALTHCHECK для приложения.
- Разделить окружения (docker-compose.override.yml) для разработки.

