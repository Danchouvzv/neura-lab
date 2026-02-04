Neura Lab
=========

Коротко о проекте
-----------------

Neura Lab — лёгкая и творческая среда для экспериментов с нейросетями и симуляциями. Проект собран как небольшой фронтенд на TypeScript + Vite, где можно быстро прототипировать идеи и изучать поведение моделей.

Особенности
-----------

- Простой интерфейс для симуляций
- Компоненты: `EngineerDiary`, `Simulator`, `Layout`
- Минимальная и понятная структура кода

Быстрый старт
------------

1. Установите зависимости:

   npm install

2. Запустите в режиме разработки:

   npm run dev

3. Откройте в браузере: http://localhost:5173

Куда смотреть в коде
-------------------

- Точка входа: `index.tsx`
- Основная логика UI: `App.tsx` и `Layout.tsx`
- Компоненты: `components/` — смотрите `Simulator.tsx` и `EngineerDiary.tsx` для примеров

Как помочь
---------

- Открывайте issues с идеями и багами
- Делайте форки, ветки и pull request'ы

Лицензия
--------

MIT — берите, используйте и улучшайте.

Спасибо за интерес к Neura Lab! Если нужна помощь с настройкой или деплоем — напишите.
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1mee_aP93W4faTD0bUqB2OAHJwX7PPYdF

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
