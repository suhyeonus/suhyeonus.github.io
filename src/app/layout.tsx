import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import {
  Chiron_Hei_HK,
  JetBrains_Mono,
  Noto_Sans_KR,
  Noto_Serif_KR,
} from "next/font/google";
import cn from "classnames";
import { Gnb } from "./_components/gnb";

import "./globals.css";

const sans = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-sans" });
const title = Chiron_Hei_HK({ subsets: ["latin"], variable: "--font-title" });
const display = Noto_Serif_KR({
  subsets: ["latin"],
  variable: "--font-display",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link
          rel="mask-icon"
          href="/favicon/safari-pinned-tab.svg"
          color="#000000"
        />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="msapplication-config"
          content="/favicon/browserconfig.xml"
        />
        <meta name="theme-color" content="#FFFFE3" />
      </head>
      <body
        className={cn(
          sans.className,
          sans.variable,
          title.variable,
          display.variable,
          mono.variable,
          "bg-bg text-fg",
        )}
      >
        <Gnb />
        <div className="min-h-screen pt-14">{children}</div>
      </body>
    </html>
  );
}
