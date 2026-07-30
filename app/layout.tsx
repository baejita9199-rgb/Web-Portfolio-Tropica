import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3001";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "TROPICA CRISP — Real Fruit. Loud Crunch.",
    description:
      "An interactive tropical fruit snack concept with three flavors and a draggable 3D product story.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      type: "website",
      title: "TROPICA CRISP — Real Fruit. Loud Crunch.",
      description:
        "Real tropical fruit, freeze-dried into a light and lively crunch.",
      images: [{ url: `${origin}/og-v2.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "TROPICA CRISP — Real Fruit. Loud Crunch.",
      description:
        "Real tropical fruit, freeze-dried into a light and lively crunch.",
      images: [`${origin}/og-v2.png`],
    },
    themeColor: "#F7F1E8",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
