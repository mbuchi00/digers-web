import type { Metadata } from "next";
import { Inter, Bebas_Neue, Pacifico } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digers · Smash Burger · San Fernando",
  description:
    "Smash Burgers artesanales en San Fernando. Cheese, Bacon, Biggers, American y Oklahoma. Envíos en Zona Norte. Miércoles a Domingo desde las 19hs.",
  openGraph: {
    title: "Digers · Smash Burger",
    description:
      "Smash Burgers artesanales en San Fernando. Envíos en Zona Norte.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${bebas.variable} ${pacifico.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-cream text-brand-ink">
        {children}
      </body>
    </html>
  );
}
