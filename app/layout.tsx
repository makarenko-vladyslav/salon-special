import { MotionLayer } from "@/components/motion-layer";
import "./motion-layer.css";
import type { Metadata } from "next";
import { LocaleProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Salon Special | Преміальний салон краси на Печерську",
  description: "Бездоганний манікюр, складне фарбування волосся та послуги в 4 руки. 100% енергонезалежність, гарантія якості 7 днів. Запишіться онлайн!",
  keywords: ["салон краси київ", "манікюр печерськ", "airtouch київ", "салон з генератором", "послуги в 4 руки"],
  icons: {
    icon: '/icon.svg'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Source+Sans+3:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
        <MotionLayer />
      </body>
    </html>
  );
}
