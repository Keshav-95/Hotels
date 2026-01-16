import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ramperdio-style Travel | Compare Flights & Hotels",
  description:
    "Compare flights, hotels, packages, and car rentals with instant partner redirects and no hidden fees.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Ramperdio-style Travel",
    description:
      "Compare flights, hotels, packages, and car rentals with instant partner redirects and no hidden fees.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
