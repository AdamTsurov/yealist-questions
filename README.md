# Yealist Questions

Веб-приложение для подготовки к техническим собеседованиям по фронтенд-разработке с фильтрацией вопросов по категориям, поиском и подсветкой примеров кода.

🔗 Демо: [vercel.app](https://vercel.app)

## 🛠 Технологический стек

- Core: React 19, TypeScript 5.9, Vite 7
- State Management & Routing: Redux Toolkit, React Redux, React Router v7
- Контент и безопасность:
  - react-markdown + remark-gfm — рендеринг вопросов и развёрнутых ответов в формате Markdown
  - react-syntax-highlighter — подсветка синтаксиса в блоках кода
  - dompurify + html-react-parser — безопасный парсинг и санитизация HTML для защиты от XSS
- Стили, тестирование и качество кода: SCSS, Autoprefixer, Vitest, React Testing Library, ESLint (Flat Config), Prettier, Husky

## ✨ Основной функционал

- Просмотр и фильтрация базы вопросов по направлениям, категориям и уровню сложности
- Поиск по ключевым словам и пагинация списка вопросов
- Отображение подробных ответов с поддержкой Markdown и подсветкой синтаксиса кода
- Отказоустойчивая загрузка данных: автоматический fallback на локальные мок-данные при недоступности внешнего API

## 🚀 Локальный запуск

1. Клонируйте репозиторий:

   ```bash
   git clone https://github.com/AdamTsurov/yealist-questions.git
   cd yealist-questions
   ```

2. Установите зависимости:

   ```bash
   npm install
   ```

3. При необходимости создайте файл `.env` на основе `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Запустите проект в режиме разработки:
   <<<<<<< HEAD

=======

> > > > > > > origin/main

```bash
npm run dev
```

<<<<<<< HEAD

## Доступные скрипты

- `npm run dev` — запуск dev-сервера Vite
- `npm run build` — проверка типов TypeScript и сборка production-бандла
- `npm run lint` — проверка кода линтером ESLint
- `npm run test` — запуск юнит- и компонентных тестов (Vitest)
  \=======

### Доступные скрипты

- `npm run dev` — запуск dev-сервера Vite
- `npm run build` — проверка типов TypeScript и сборка production-бандла
- `npm run lint` — проверка кода линтером ESLint

> > > > > > > origin/main
