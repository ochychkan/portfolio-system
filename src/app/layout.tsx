import type { Metadata } from "next";
import { bodyFont, displayFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ольга Чичкань — UI/UX дизайнерка",
  description:
    "Я створюю цифрові сервіси, які допомагають людям досягати цілей і дбати про себе.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="bg-canvas font-body text-body text-ink">{children}</body>
    </html>
  );
}
