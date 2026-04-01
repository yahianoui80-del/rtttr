import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUXE | Premium E-Commerce",
  description: "Discover premium products with an exceptional shopping experience",
  keywords: "e-commerce, premium, luxury, shopping",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
