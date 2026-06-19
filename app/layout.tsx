import type { Metadata } from "next";
import { Poppins, Lora } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sâdhak.Holistic — Yoga, meditación y bienestar integral",
  description:
    "Yoga real, para personas reales que buscan conocerse más y acercarse a Dios a través de esta práctica de autoconocimiento. Clases en vivo, grabadas y 1 a 1 con Stefi, online desde donde estés.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-page text-body font-body">
        {children}
      </body>
    </html>
  );
}
