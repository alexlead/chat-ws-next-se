# Chat + Meetings (Next.js + WebSocket + TanStack Query)

## 🚀 Запуск

1. Установка и запуск бэкенд:
   ```bash
   cd backend
   npm install
   npm run dev

2. Установка и запуск фронтенда:
   ```bash
   cd frontend
   npm install
   npm run dev

Приложение будет доступно на http://localhost:3000

## Архитектурные решения

### Server components
- компонент Meetings загружает встречи на сервере и передаёт их через HydrationBoundary. Это даёт быстрый первый рендер и SEO.

### Client components
 - ChatContainer, MessageList, MessageInput, MeetingsClient. Здесь живёт логика обновления UI и работы с событиями.

 ## WebSocket чат

- Вынесен в ChatContainer как client component, потому что WebSocket API доступен только в браузере.
- Сообщения разделены на компоненты (MessageList, MessageItem, MessageInput), чтобы упростить поддержку и стилизацию.
- Реализовано автоматическое пересылание недоставленных сообщений при восстановлении соединения.

## Meetings (TanStack Query)

- На сервере (Meetings) выполняется prefetchQuery и dehydrate.
- На клиенте (MeetingsClient) используется useQuery для интерактивного обновления.
- Такое разделение позволяет видеть список встреч даже при выключенном JS, а кнопка «Обновить» работает без перезагрузки страницы.


![screenshot](screenshot.png)