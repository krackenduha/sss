import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHOTLOG — спортивный дневник стрелка",
  description: "Тренировки, серии, выстрелы и аналитика в одном месте."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}