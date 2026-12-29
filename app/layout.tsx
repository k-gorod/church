import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "../src/index.scss";

export const metadata: Metadata = {
  metadataBase: new URL("https://church-minsk.by"),
  title: {
    template: "%s | Свет Миру — церковь в Минске, Беларусь",
    default: "Свет Миру — Христосская церковь полного Евангелия в Минске",
  },
  description:
    "Христианская церковь полного Евангелия «Свет Миру» в Минске, Республика Беларусь. Более двадцати лет двери церкви открыты для каждого. Пастор Олег Козлов. Богослужения, служения, онлайн-трансляции, контакты.",
  keywords: [
    "церковь Минск",
    "христианская церковь Беларусь",
    "церковь полного Евангелия",
    "Свет Миру",
    "пастор Олег Козлов",
    "церковь в Беларуси",
    "христианские ресурсы Беларусь",
    "богослужения Минск",
  ],
  authors: [{ name: "Олег Козлов", url: "https://t.me/Olegus76" }],
  creator: "Олег Козлов",
  publisher: "Церковь «Свет Миру»",
  category: "Religion",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Свет Миру — церковь в Минске, Беларусь",
    description:
      "Христианская церковь полного Евангелия «Свет Миру» в Минске. Пастор Олег Козлов. Более 20 лет служения.",
    url: "/",
    siteName: "Свет Миру",
    locale: "ru_BY",
    type: "website",
    images: [
      {
        url: "/assets/fest.jpg",
        width: 1200,
        height: 630,
        alt: "Свет Миру церковь Минск",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Свет Миру — церковь в Минске, Беларусь",
    description:
      "Христианская церковь полного Евангелия «Свет Миру» в Минске, Республика Беларусь.",
    images: ["/assets/fest.jpg"],
    creator: "@Olegus76",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}