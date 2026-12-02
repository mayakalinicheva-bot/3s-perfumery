# 3S — Niche Perfumery

Первый экран каталога 3S. Next.js App Router, TypeScript и CSS Grid. Исходные фотографии портрета и флакона подготовлены в WebP. В сетке из 20 ароматов вручную распределены шесть цветных флаконов.

## Локальный запуск

Установите Node.js 24 и выполните:

```sh
npm ci
npm run dev
```

Откройте http://localhost:3000. Для production-сборки выполните `npm run build`, затем `npm start`.

## Каталог и оформление

Товары и порядок изображений находятся в `src/data/products.ts`, структура меню — в `src/data/navigation.ts`. Фильтр выпуска становится доступным при появлении товара с соответствующим полем `edition`. Информационные пункты ожидают собственных страниц.

Файл `src/styles/tokens.css` задаёт типографику и визуальные токены. Используются локально доступные Akzidenz-Grotesk и Helvetica Neue с системным fallback Arial. Для одинаковой типографики на всех устройствах нужны лицензированные для веба файлы WOFF2 Akzidenz-Grotesk Halbfett (600), Helvetica Neue Regular (400) и Medium (500).

## Публикация

Ветка production — `main`. Vercel собирает отдельные preview для рабочих веток. Для отката выберите предыдущий успешный production deployment проекта в Vercel и выполните Instant Rollback. История для отката появится после следующего production-релиза.

[Скриншот главной страницы, 1536 × 960](docs/homepage.png)
