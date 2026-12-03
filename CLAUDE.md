@AGENTS.md

# portfolio-system

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Значення живуть тільки в блоці `@theme` у `src/app/globals.css`. Тут лише назви.

- Кольори: `canvas`, `accent`, `accent-fill`, `ink`, `ink-muted`, `danger`, `illustration`, `blob` (плями під іконками). Стандартну палітру Tailwind скинуто.
- Розміри тексту: `text-display`, `text-display-small` (заголовки на вузьких екранах), `text-eyebrow`, `text-card-title`, `text-body` (також кнопка), `text-nav`. Стандартні скинуто.
- Шрифти: `font-display`, `font-body` (підключені в `src/app/fonts.ts`).
- Радіуси: `rounded-control` (кнопки, поля), `rounded-card` (картки). Стандартні скинуто.
- Пропорції: `aspect-cover`, `aspect-portrait`, `aspect-hero`; квадрат — стандартний `aspect-square`.
- Лише для сторінок, не для компонентів: `max-w-page` (`--container-page`), `py-section` / `gap-section` (`--spacing-section`).
- Відступи: тільки 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8 (`p-4`, `gap-6`).
- Окремих токенів поверхні й лінії немає: картки — `canvas`, рамки, лінії, межі полів і межа другорядної кнопки — `accent` (не `accent-fill`: на `canvas` менше 3:1).

## Компоненти

Лежать у `src/components/`. Параметри, стани й приклади коду — у `.mdx` поруч із компонентом.

- `Button`: дія на сторінці; з `href` — посилання з виглядом кнопки. `variant`: `primary` / `secondary`, `size`: `default` / `large`.
- `FormField`: текстове поле з підписом і повідомленням про помилку.
- `WorkCard`: картка роботи з обкладинкою, назвою й описом; уся картка — посилання.
- `Navigation`: меню сайту, на вузькому екрані згортається в кнопку.
- `Pillar`: опора підходу — декоративна іконка на плямі (`icon`, за потреби `backdrop`) і підпис (`label`).

## Правила

Заповнимо далі.

## Посилання

- План сайту: [План сайту-портфоліо.pdf](<План сайту-портфоліо.pdf>)
