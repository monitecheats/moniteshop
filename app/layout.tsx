import type { Metadata } from "next";
import "./globals.css";
import { detectLocale } from "@/lib/utils";
import { headers } from "next/headers";
import { dictionary } from "@/lib/i18n";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Monite Shop",
  description: "Loja digital para planos Monite - Free Fire"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const headerList = headers();
  const locale = detectLocale(headerList.get("accept-language") || "");
  const t = dictionary[locale];

  return (
    <html lang={locale}>
      <body className="min-h-screen bg-background text-foreground">
        <Navbar t={t} />
        <main className="container py-8">{children}</main>
      </body>
    </html>
  );
}
