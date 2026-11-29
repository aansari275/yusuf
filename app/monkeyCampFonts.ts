// Fonts for Monkey Camp Caper (the game is synced from Noor's site by scripts/sync-monkey-camp.mjs).
// next/font downloads them at build time and serves them from this site. They are not preloaded,
// so pages that never show the game do not fetch them. The game reads them through CSS variables
// (tailwind: font-mc-title, font-mc-ui, font-mc-talk).
import { Andika, Lilita_One, Nunito } from "next/font/google";

export const mcTitle = Lilita_One({ subsets: ["latin"], weight: "400", variable: "--font-mc-title", display: "swap", preload: false });
export const mcUi = Nunito({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-mc-ui", display: "swap", preload: false });
export const mcTalk = Andika({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mc-talk", display: "swap", preload: false });

export const MC_FONT_VARS = `${mcTitle.variable} ${mcUi.variable} ${mcTalk.variable}`;
