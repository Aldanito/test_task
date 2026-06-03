# Wellness Audio Player

Веб-прототип раздела «Аудиобиблиотека» для wellness-приложения: медитации, песни и звуки природы с полноценным плеером, мини-плеером и избранным.

**Version:** 1.0.0  
**Last Updated:** 2026-06-03

## Стек и обоснование

| Технология | Зачем |
|------------|--------|
| **React 18** | Компонентная UI, переиспользуемые блоки плеера и списка |
| **Vite** | Быстрый dev-сервер и сборка за один рабочий день |
| **TypeScript** | Типы треков, категорий и состояния плеера |
| **React Router 6** | Навигация без перезагрузки — воспроизведение не прерывается |
| **HTML5 Audio** | Нативный seek/volume/fade без тяжёлых SDK |

Логика плеера вынесена в `AudioPlayerContext`, UI — в отдельные компоненты. Избранное — `FavoritesContext` + `localStorage`.

## Требования

- Node.js 18+
- npm 9+

## Запуск локально

```bash
# 1. Клонировать репозиторий
git clone <url-репозитория>
cd test_task

# 2. Установить зависимости
npm install

# 3. Запустить dev-сервер
npm run dev
```

Откройте в браузере адрес из терминала (обычно `http://localhost:5173`). Для проверки мобильной вёрстки используйте DevTools → режим устройства (ширина ~390px).

### Сборка для продакшена

```bash
npm run build
npm run preview
```

## Функции

- **Библиотека** — 9 треков, фильтр: Всё / Песни / Медитации / Звуки
- **Плеер** — play/пауза, перемотка, next/prev, время, избранное
- **Мини-плеер** — при навигации трек продолжает играть; тап открывает полный плеер
- **Избранное** — отдельный экран, данные в `localStorage`
- **Бонус** — таймер сна (5/15/30/60 мин) с плавным затуханием, анимация при воспроизведении

## Аудио

Демо-треки используют бесплатные примеры [SoundHelix](https://www.soundhelix.com/) (Creative Commons, некоммерческое использование в демо). В продакшене замените URL на лицензированные файлы с [Pixabay Music](https://pixabay.com/music/) или собственные записи.

## Структура проекта

```
src/
  context/       # AudioPlayerProvider, FavoritesProvider
  hooks/         # favorites, sleep timer, volume fade
  helpers/       # formatTime, фильтрация, next/prev
  data/          # каталог треков
  components/    # UI: layout, library, player
  pages/         # Library, Favorites
```

## Деплой (Vercel)

1. Загрузите репозиторий на GitHub.
2. [vercel.com](https://vercel.com) → **Add New Project** → Import репозитория.
3. Framework Preset: **Vite**, Build: `npm run build`, Output: `dist`.
4. Deploy.

Для SPA-маршрутов в проекте есть `vercel.json` с rewrite на `index.html`.

**Демо:** после деплоя добавьте сюда ссылку вида `https://your-app.vercel.app`

## Git-история

Работа разбита на логические коммиты: scaffold → data → player → UI → favorites → bonus → docs.

## Changelog

### 1.0.0 (2026-06-03)

- Первый релиз: библиотека, плеер, мини-плеер, избранное, таймер сна, fade-out
