import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MDD - Monde de Dév",
  description: "Réseau social pour développeurs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
