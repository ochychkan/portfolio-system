import type { Metadata } from "next";
import { bodyFont, displayFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olha Chychkan — UI/UX Designer",
  description:
    "I create digital products for mental wellness and goal setting - with care, empathy and a bit of magic.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="bg-canvas font-body text-body text-ink">{children}</body>
    </html>
  );
}
