# Requiem-MNS
**Microservices Notification System**

Система микросервисных уведомлений на Nest.js с RabbitMQ и Telegram API.

## Архитектура
- **Producer** — отправляет события в RabbitMQ
- **Consumer** — получает события и обрабатывает их
- **Telegram Service** — отправляет уведомления через Telegram Bot API

## Технологии
- Node.js + Nest.js
- RabbitMQ
- Telegram Bot API
- Docker + Docker Compose

## Запуск

\\\ash
# Запуск всех сервисов через Docker
docker-compose up --build

# Локальная разработка (без Docker)
npm run start:producer
npm run start:consumer
npm run start:telegram
\\\

## Автор
Реквием Константин Леонидович

## Лицензия
MIT
