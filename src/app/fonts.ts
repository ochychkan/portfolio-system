import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";

// Жоден із двох шрифтів не має підмножини "cyrillic" у Google Fonts,
// тому next/font приймає тут лише "latin". Кирилиця показується запасним шрифтом.

export const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--next-font-display",
});

// Вісь opsz не підключена: без неї DM Sans має стандартне значення 14, як у макеті.
export const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--next-font-body",
});
