# Мультистейдж Dockerfile для Go приложения
# Этап сборки
FROM golang:1.22-alpine AS builder
WORKDIR /app
# Включаем модули
ENV CGO_ENABLED=0 GO111MODULE=on
# Кешируем зависимости
COPY go.mod go.sum ./
RUN go mod download
# Копируем исходники
COPY . .
# Собираем бинарь
RUN go build -o dark_market ./main.go

# Этап рантайма (минимальный образ)
FROM alpine:3.20
WORKDIR /app
# Добавим непривилегированного пользователя
RUN adduser -D dark
USER dark
# Копируем бинарь и нужные директории (templates, static, migrations)
COPY --from=builder /app/dark_market /app/dark_market
COPY --from=builder /app/templates /app/templates
COPY --from=builder /app/static /app/static
COPY --from=builder /app/backend/db/migrations /app/migrations
# Порт сервера
EXPOSE 1478
# Переменные окружения можно переопределять в compose
ENV DB_DSN=""
# Запуск
ENTRYPOINT ["/app/dark_market"]
