# Wellness Audio Player

Веб-прототип раздела «Аудиобиблиотека» для wellness-приложения: медитации, песни и звуки природы с полноценным плеером, мини-плеером и избранным.

**Version:** 1.0.19  
**Last Updated:** 2026-06-03

## Стек и обоснование


| Технология                      | Зачем                                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------------- |
| **React 19**                    | Компонентная UI, переиспользуемые блоки плеера и списка                                           |
| **Vite**                        | Быстрый dev-сервер и production-сборка                                                            |
| **TypeScript**                  | Типы треков, категорий и состояния плеера                                                         |
| **React Router 7**              | Навигация без перезагрузки — воспроизведение не прерывается                                       |
| **HTML5 Audio + Web Audio API** | Seek и воспроизведение; затухание через `GainNode` (работает на iOS, в отличие от `audio.volume`) |
| **Docker + nginx**              | Статический деплой с SPA и раздачей `public/audio`                                                |


Логика плеера — `AudioPlayerProvider` + `useAudioPlayer`; избранное — `FavoritesProvider` + `localStorage`.

## Требования

- Node.js 18+ и npm 9+ (локальная разработка)
- Docker 24+ и Docker Compose v2 (контейнер)
- [Railway CLI](https://docs.railway.com/guides/cli) (деплой)

## Запуск локально

```bash
git clone 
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

1. Установите CLI и войдите:

```bash
npm i -g @railway/cli
railway login
```

1. В корне проекта привяжите сервис и задеплойте:

```bash
cd test_task
railway init          # один раз: новый проект или привязка
railway up            # сборка по Dockerfile из railway.toml
```

1. Публичный URL:

```bash
railway domain (https://testprojectjun3-production.up.railway.app)
```

Конфигурация: `[railway.toml](railway.toml)` — builder `DOCKERFILE`, healthcheck `/`. Nginx слушает порт из переменной `**PORT**` (Railway задаёт её автоматически).

**Альтернатива:** импорт репозитория в [railway.app](https://railway.app) → Deploy from GitHub → Dockerfile.

## Функции

- **Библиотека** — 9 треков, поиск по названию и фильтр категории (Песни / Медитации / Звуки)
- **Плеер** — play/пауза, перемотка, next/prev, избранное
- **Мини-плеер** — название, `текущее / общее` время, полоса прогресса; воспроизведение при смене экрана
- **Избранное** — отдельный экран; снятие с сердца не прерывает текущий трек
- **Бонус** — таймер сна (10 сек / 5–60 мин), плавное затухание (Web Audio, iOS), анимация обложки по категории

## Аудио

Файлы `public/audio/track1.mp3` … `track9.mp3` — демо [SoundHelix](https://www.soundhelix.com/). В Docker/nginx копируются в образ для same-origin воспроизведения.

## Структура проекта

```
src/
  context/       # AudioPlayerProvider, FavoritesProvider
  hooks/         # useAudioPlayer, useFavorites, sleep timer, volume fade
  helpers/       # formatTime, getAdjacentTrack, audio gain, …
  data/          # каталог треков
  components/    # layout, library, player
  pages/         # Library, Favorites
Dockerfile
docker-compose.yml
docker-entrypoint.sh
railway.toml
```

## Git-история

Логические коммиты: scaffold → data → player → UI → favorites → bonus → deploy → player polish.

## Changelog

### 1.0.19 (2026-06-03)

- Десктоп: карточка приложения, модальный плеер, без наложения библиотеки

### 1.0.18 (2026-06-03)

- Рефакторинг: провайдеры отдельно от хуков, без неиспользуемого API и shuffle-spacer
- `playFromList`, хелпер избранного в `helpers/favorites/`

### 1.0.17 (2026-06-03)

- Удалён случайный порядок (shuffle)

### 1.0.16 (2026-06-03)

- Liquid glass UI: frosted panels, blur, soft gradient background

### 1.0.15 (2026-06-03)

- Поиск по названию и выпадающий фильтр категорий вместо чипов

### 1.0.14 (2026-06-03)

- Исправлена иконка «следующий трек» (больше не дублирует «назад»)
- Затухание на iOS: убран скачок громкости в конце таймера сна

### 1.0.13 (2026-06-03)

- Затухание через Web Audio `GainNode` и `playsinline` для iPhone
- Кнопки prev/next (круглые SVG)

### 1.0.12 (2026-06-03)

- Nginx слушает `PORT` из окружения Railway (исправлен failed healthcheck)

### 1.0.11 (2026-06-03)

- Docker Compose и деплой Railway
- Удалён дублирующий `getQueueAdjacentTrack`
- Снятие из избранного не ломает очередь при воспроизведении

### 1.0.0 (2026-06-03)

- Первый релиз: библиотека, плеер, мини-плеер, избранное, таймер сна

