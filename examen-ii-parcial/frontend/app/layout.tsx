import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Examen II Parcial - Desarrollo Web II",
  description: "Visualización de productos con Next.js, Chart.js y Express",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
