// Цей файл читає тільки Storybook (сайт на Next.js його не використовує).
// Storybook 11 сам копіює теку public у свою збірку, а збирається він у
// public/storybook: тека копіювалась би сама в себе, і збірка падала б.
const config = { publicDir: false };

export default config;
