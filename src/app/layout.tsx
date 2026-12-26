import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import { WallpaperProvider } from "@/lib/wallpaper";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Guilherme Moreira | Desenvolvedor Fullstack",
  description:
    "Portfólio de Guilherme Moreira, desenvolvedor web fullstack (C#/.NET, Flutter, PHP, Next.js): projetos, experiência e stack, com um sistema operacional interativo dentro, o GuiOS.",
  keywords: [
    "Guilherme Moreira",
    "desenvolvedor fullstack",
    "Next.js",
    "React",
    "TypeScript",
    "PHP",
    "portfólio",
  ],
  authors: [{ name: "Guilherme Moreira", url: "https://github.com/GuiCMoreira" }],
  openGraph: {
    title: "Guilherme Moreira | Desenvolvedor Fullstack",
    description:
      "Um portfólio que é um sistema operacional: janelas, dock, terminal interativo e command palette. C#/.NET, Flutter, PHP e Next.js.",
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
    siteName: "GuiOS",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guilherme Moreira | Desenvolvedor Fullstack",
    description:
      "Um portfólio que é um sistema operacional: janelas, dock, terminal interativo e command palette.",
  },
};

export const viewport = {
  themeColor: "#07080c",
  // viewport-fit=cover: o GuiOS ocupa a tela toda em iPhones com notch;
  // os safe-area-insets protegem status bar, dock e home indicator.
  viewportFit: "cover" as const,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          <WallpaperProvider>
            <LanguageProvider>{children}</LanguageProvider>
          </WallpaperProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
