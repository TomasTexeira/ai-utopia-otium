import type { Metadata } from "next";
import { Cormorant_Garamond, EB_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const serif = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Otium — El ocio que produce",
  description:
    "El ocio cultivado de los romanos, devuelto por máquinas. Una inteligencia que hace el negotium para devolverte el otium: automatización para PyMEs y una academia que recapacita.",
  openGraph: {
    title: "Otium — El ocio que produce",
    description: "Reclaim the cultivated hour.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
    >
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
