import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FEHOME · Prateleiras, sapateiras e mesas de aço",
  description:
    "Prateleiras, sapateiras e mesas com estrutura de aço, feitas pela Glass Metal. Design que transforma. Preço que aproxima.",
  icons: { icon: "/images/fehome-simbolo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}
