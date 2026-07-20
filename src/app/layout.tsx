import type { Metadata } from "next";
import { Noto_Sans_Armenian } from "next/font/google";
import "./globals.css";

const notoSansArmenian = Noto_Sans_Armenian({
  variable: "--font-noto-sans-armenian",
  subsets: ["latin", "armenian"],
});

export const metadata: Metadata = {
  title: "Maya - Կոնտենտ ստեղծող և SMM մասնագետ",
  description: "Օգնում եմ բրենդներին և անհատներին ստեղծել ուշադրություն գրավող կոնտենտ, զարգացնել սոցիալական էջերը և իրենց գաղափարները դարձնել դիտվող Reels։",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hy"
      className={`${notoSansArmenian.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
