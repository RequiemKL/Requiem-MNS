<h1 align="center">◆ Requiem-MNS</h1>
<h3 align="center">Microservices Notification System</h3>

<p align="center">
  <strong>Nest.js</strong> &nbsp;·&nbsp; <strong>RabbitMQ</strong> &nbsp;·&nbsp; <strong>Telegram API</strong> &nbsp;·&nbsp; <strong>Docker</strong>
</p>

---
## ════ АРХИТЕКТУРА ════

    REST API            RABBITMQ                   TELEGRAM
    ────────►           ────────                   ────────
    ( :3000 )      Queue: notifications            Bot API (+mirrors)
                   ACK / NACK (manual)         HTML-форматирование

    PRODUCER                                       CONSUMER
    ──────────                                     ──────────
    HTTP-сервис                                    Микросервис
    Nest.js                                        Nest.js
    UUID (идемпотентность)                         Форматтер

| Компонент | Роль |
|:---|:---|
| **Producer** | Приём событий через REST API. Генерация UUID для идемпотентности. Публикация в очередь `notifications`. |
| **RabbitMQ** | Брокер сообщений. Порты `5672`, `15672`. Очередь `notifications`. Ручное подтверждение обработки. |
| **Consumer** | Чтение из очереди. Форматирование уведомлений. Отправка через Telegram Bot API. Поддержка зеркал API для обхода блокировок. |

---

## ════ ТЕХНОЛОГИИ ════

| Слой | Стек |
|:---|:---|
| **Runtime** | Node.js 20+ |
| **Framework** | Nest.js 11 — микросервисы, Swagger, валидация |
| **Broker** | RabbitMQ 3 — управление через Docker |
| **Уведомления** | Telegram Bot API — HTML-форматирование зеркала API |
| **Язык** | TypeScript 5 — strict-режим |
| **Инфраструктура** | Docker + Docker Compose |
| **Качество кода** | ESLint 9 + Prettier — 0 ошибок, 0 предупреждений |
| **Тестирование** | Jest — 14 unit-тестов |

---

## ════ ЗАПУСК ════

### Локальная разработка

**RabbitMQ**

docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management

**Producer**

cd apps/producer
npm install
npm run start:dev


**Consumer**

cd apps/consumer
npm install
npm run start:dev


### Docker Compose

docker-compose up --build


### Переменные окружения
Файл `.env` в корне проекта:


TELEGRAM_BOT_TOKEN=your_token  | 
TELEGRAM_CHAT_ID=your_chat_id


---

## ════ API ДОКУМЕНТАЦИЯ ════

Swagger UI доступен после запуска Producer:

→ [http://localhost:3000/api/docs]

---

## ════ ТЕСТИРОВАНИЕ ════

**Producer** (6 тестов)

cd apps/producer && npm test

**Consumer** (8 тестов)

cd apps/consumer && npm test


---

## ════ ИНФОРМАЦИЯ ════

**Автор**
Реквием Константин Леонидович

**Лицензия**
MIT © 2026 Реквием Константин Леонидович
