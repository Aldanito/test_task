# Wellness Audio Player

Веб-прототип раздела «Аудиобиблиотека» для wellness-приложения: медитации, песни и звуки природы с полноценным плеером, мини-плеером и избранным.

**Version:** 1.0.12  
**Last Updated:** 2026-06-03

## Стек и обоснование

| Технология | Зачем |
|------------|--------|
| **React 19** | Компонентная UI, переиспользуемые блоки плеера и списка |
| **Vite** | Быстрый dev-сервер и production-сборка |
| **TypeScript** | Типы треков, категорий и состояния плеера |
| **React Router 7** | Навигация без перезагрузки — воспроизведение не прерывается |
| **HTML5 Audio** | Нативный seek/volume/fade без тяжёлых SDK |
| **Docker + nginx** | Статический деплой с SPA и раздачей `public/audio` |

Логика плеера вынесена в `AudioPlayerContext`, UI — в отдельные компоненты. Избранное — `FavoritesContext` + `localStorage`.

## Требования

- Node.js 18+ и npm 9+ (локальная разработка)
- Docker 24+ и Docker Compose v2 (контейнер)
- [Railway CLI](https://docs.railway.com/guides/cli) (деплой)

## Запуск локально

```bash
git clone <url-репозитория>
cd test_task
npm install
npm run dev
```

Откройте адрес из терминала (обычно `http://localhost:5173`). Для мобильной вёрстки: DevTools → режим устройства (~390px).

### Production-сборка

```bash
npm run build
npm run preview
```

## Docker Compose

Собирает Vite-приложение и отдаёт через nginx на порту **8080**:

```bash
docker compose up --build
```

Откройте `http://localhost:8080`.

Остановка:

```bash
docker compose down
```

## Деплой на Railway

1. Установите CLI и войдите (уже выполнено, если видите `Logged in as …`):

```bash
npm i -g @railway/cli
railway login
```

2. В корне проекта привяжите сервис и задеплойте:

```bash
cd test_task
railway init          # новый проект или привязка к существующему
railway up            # сборка по Dockerfile из railway.toml
```

3. Сгенерируйте публичный URL:

```bash
railway domain
```

Конфигурация: [`railway.toml`](railway.toml) — builder `DOCKERFILE`, healthcheck `/`. Nginx слушает порт из переменной **`PORT`** (Railway задаёт её автоматически).

**Альтернатива:** импорт репозитория в [railway.app](https://railway.app) → Deploy from GitHub → Dockerfile.

### Деплой на Vercel (опционально)

Framework: **Vite**, build: `npm run build`, output: `dist`. SPA rewrite — [`vercel.json`](vercel.json).

## Функции

- **Библиотека** — 9 треков, фильтр: Всё / Песни / Медитации / Звуки
- **Плеер** — play/пауза, перемотка, next/prev, shuffle, избранное
- **Мини-плеер** — название, `текущее / общее` время, полоса прогресса
- **Избранное** — отдельный экран; снятие с сердца не прерывает текущий трек
- **Бонус** — таймер сна (10 сек / 5–60 мин), плавное затухание через Web Audio (в т.ч. iOS), анимация обложки

## Аудио

Файлы `public/audio/track1.mp3` … `track9.mp3` — демо [SoundHelix](https://www.soundhelix.com/). В Docker/nginx копируются в образ для same-origin воспроизведения.

## Структура проекта

```
src/
  context/       # AudioPlayerProvider, FavoritesProvider
  hooks/         # favorites, sleep timer, volume fade
  helpers/       # formatTime, shuffle, getAdjacentTrack, …
  data/          # каталог треков
  components/    # layout, library, player
  pages/         # Library, Favorites
Dockerfile
docker-compose.yml
railway.toml
```

## Git-история

Логические коммиты: scaffold → data → player → UI → favorites → bonus → docs → player improvements → deploy.

## Changelog

### 1.0.12 (2026-06-03)

- Nginx слушает `PORT` из окружения Railway (исправлен failed healthcheck)

### 1.0.11 (2026-06-03)

- Docker Compose и деплой Railway
- Удалён дублирующий `getQueueAdjacentTrack`, используется `getAdjacentTrack`
- Снятие из избранного не ломает очередь при воспроизведении

### 1.0.0 (2026-06-03)

- Первый релиз: библиотека, плеер, мини-плеер, избранное, таймер сна
