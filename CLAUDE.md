@AGENTS.md

# portfolio-system

## Проєкт і стек

Сайт-портфоліо Ольги Чичкань: перезбірка з дизайн-системою. Тема одна, темна.

- Next.js 16 (App Router), React 19, TypeScript.
- Tailwind CSS 4: токени в блоці `@theme` у `src/app/globals.css`, окремого конфігу немає.
- Storybook 11 (`@storybook/nextjs-vite`, аддони docs і a11y).
- Сторінки — у `src/app/`, компоненти — у `src/components/`, картинки — у `src/assets/`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Значення живуть тільки в `@theme`. Стандартну палітру Tailwind скинуто.

| Токен | Для чого | Приклад |
| --- | --- | --- |
| `canvas` | фон сторінки й карток; текст у світлому полі форми | `bg-canvas` |
| `accent` | надзаголовок, лінії, рамки, межі полів і другорядної кнопки, контур фокусу | `border-accent` |
| `accent-fill` | заливка основної кнопки; підказка в полі форми | `bg-accent-fill` |
| `ink` | основний текст; фон поля форми; межа під мишею | `text-ink` |
| `ink-muted` | приглушений текст, вимкнені стани | `text-ink-muted` |
| `danger` | текст помилки й межа поля з помилкою | `text-danger`, `border-danger` |
| `illustration` | декоративні іконки | `fill-illustration`, `stroke-illustration` |
| `blob` | плями під іконками | `fill-blob` |

- Напівпрозорість — модифікатором на токені: `bg-canvas/50`, `bg-accent-fill/40`.
- Окремих токенів поверхні й лінії немає: картки — `canvas`, лінії й рамки — `accent`.
- Для меж не бери `accent-fill`: на `canvas` контраст менше 3:1.

## Типографіка

Шрифти: `font-display` (Plus Jakarta Sans) і `font-body` (DM Sans), підключені в `src/app/fonts.ts`. Лише латиниця: кирилиця показується запасним шрифтом.

Висота рядка, трекінг і жирність уже входять у токен розміру. Стандартні розміри (`text-sm` тощо) скинуто.

| Клас | Де |
| --- | --- |
| `text-display` | головний заголовок на широкому екрані |
| `text-display-small` | заголовки на вузьких екранах: `text-display-small md:text-display` |
| `text-eyebrow` | надзаголовок |
| `text-card-title` | назва картки; підпис `Pillar` від `md` |
| `text-body` | основний текст і кнопка (заданий на `body`) |
| `text-nav` | меню, підписи полів, помилки, пояснення |

## Відступи, радіуси й пропорції

- Відступи: 8, 12, 16, 24, 32 px — числа 2, 3, 4, 6, 8: `p-4`, `px-6`, `gap-8`, `mt-2`.
- Радіуси: `rounded-control` (кнопки, поля, пункти меню), `rounded-card` (картки, панелі). Стандартні скинуто.
- Пропорції: `aspect-cover` (обкладинка роботи), `aspect-portrait` (портрет), `aspect-hero` (фон першого екрана); квадрат — стандартний `aspect-square`.
- Розкладка, лише для сторінок: `max-w-page` (ширина контенту), `py-section` і `gap-section` (між великими секціями).

## Компоненти

Лежать у `src/components/`; поруч із кожним — `<Назва>.stories.tsx` і `<Назва>.mdx` (параметри, стани, токени, приклади коду). `className` не приймають `Button`, `FormField`, `WorkCard`.

| Компонент | Що це | Варіанти | Стани |
| --- | --- | --- | --- |
| `Button` | дія на сторінці; з `href` — посилання з виглядом кнопки | `variant`: `primary`, `secondary`; `size`: `default`, `large` | default, hover, focus; disabled з `disabledReason` (без `href`) |
| `FormField` | текстове поле з підписом (`label`) | один | default, hover, focus, заповнене, помилка (`error`, `errorText`), disabled |
| `Navigation` | меню сайту (`items`, `activeHref`, `menuLabel`) | широкий екран — ряд; до `md` — кнопка-бургер і панель | пункт: default, hover, focus, активний; меню: закрите, відкрите |
| `WorkCard` | картка роботи (`title`, `description`, `cover`, `coverAlt`, `href`), уся — посилання | один | default, hover, focus |
| `Pillar` | опора підходу: іконка й підпис (`label`, `icon`, `backdrop`) | з окремою плямою або без | не інтерактивний |
| `WaveBand` | хвиляста лінія з туманом, декоративний перехід | без вмісту — смуга; з вмістом (`children`) — батько обрізає туман | не інтерактивний |

## Правила

### Токени

- Кольори, розміри тексту, радіуси й пропорції — тільки з токенів.
- Не використовуй класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-lg`): вони мовчки не працюють. Після змін перевіряй це.
- Нових кольорів не додавай. Hex і rgb поза `@theme` не пиши.
- Відступи в компонентах — тільки кроки 2, 3, 4, 6, 8.
- `max-w-page`, `py-section`, `gap-section` — тільки на сторінках, не в компонентах.
- Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#...]`.

### Компоненти й стани

- Використовуй готові компоненти замість нових.
- Кожен інтерактивний елемент має стани default, hover, focus і disabled; поле форми — ще й помилку.
- Фокус: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`.
- Вимкнена кнопка — через `aria-disabled`, не атрибут `disabled`, і з поясненням (`disabledReason`).
- Контраст: текст — не менше 4,5:1, межі й контур фокусу — не менше 3:1. На іншому фоні, ніж `canvas`, перевіряй заново.

### Картинки

- Картинки лежать в `src/assets/` і імпортуються: `import cover from "@/assets/work-cover-example.webp"`.
- SVG з макета — React-компоненти з класами токенів (`src/assets/hero/art.tsx`).
- Розмір фотографій і обкладинок задавай пропорцією (`aspect-cover`), не фіксованою висотою.

### Storybook

- Після змін у компоненті в тому ж кроці оновлюй його історію (`argTypes`, `args`) і документацію `.mdx`.
- Одна інтерактивна історія `Playground` на компонент, стани — через Controls; `title` латиницею.
- Новий компонент — з історією, `.mdx` і рядком у таблиці вище.
- Після змін у `@theme` онови `src/foundations/Tokens.mdx` і списки токенів тут.
- Порядок роботи зі Storybook — у скілі `storybook`.

## Посилання

- План сайту: [План сайту-портфоліо.pdf](<План сайту-портфоліо.pdf>)
- Storybook (локально): http://localhost:6006 після `npm run storybook`.
- Storybook (опублікований): https://portfolio-system-beta.vercel.app/storybook/ — збирається разом із сайтом під час `npm run build`.
- Сторінка токенів у Storybook: `Foundations/Tokens` (`src/foundations/Tokens.mdx`).
