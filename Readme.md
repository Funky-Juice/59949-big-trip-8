# Большое путешествие

Учебный проект интенсива HTML Academy «[Профессиональный JavaScript, уровень 2](https://htmlacademy.ru/intensive/ecmascript)».

Автор: Сергей Иншаков.

Клиентское приложение для планирования маршрута. Пользователь собирает поездку из точек: транспорт, жильё, достопримечательности и рестораны. Точки группируются по дням.

## Возможности

- Фильтры `everything`, `future` и `past`.
- Сортировка `event`, `time`, `price` и `offers`.
- Статистика: деньги, время и транспорт.
- Создание и редактирование точек маршрута.
- Работа без сети: ответы кэшируются в `localStorage`, приложение обслуживает service worker.

Источник данных — моки в `src/data/mock.js`. `src/services/api.js` держит их в памяти. `src/services/provider.js` кэширует ответы и отдаёт кэш, когда сети нет.

## Требования

- Node.js **24** (`engines.node`: `>=24`).

## Команды

```bash
npm install
npm start
npm run build
npm test
```

- `npm start` — webpack-dev-server на порту **4000**, открывает браузер.
- `npm run build` — сборка `public/bundle.js`.
- `npm test` — ESLint по каталогу `src` (flat config `eslint.config.mjs`).

## Стек

Webpack 5, ESLint 10 и `eslint-config-htmlacademy`, Chart.js, flatpickr, moment.

## Структура

- `src/main.js`, `src/menu.js` — старт, переключение Table / Stats, заголовок в офлайне.
- `src/screens`, `src/view` — экран маршрута и компоненты точек.
- `src/services` — API, provider, store, emitter.
- `src/data` — модель, справочники, моки.
- `src/charts` — графики статистики.
- `public` — разметка, стили, `sw.js`, собранный бандл.
