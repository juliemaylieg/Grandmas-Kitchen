// Supported languages for the site. English is the default / fallback.

export const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "vi", label: "Tiếng Việt", short: "VI" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];

export const DEFAULT_LANG: Lang = "en";

export const STORAGE_KEY = "gk-lang";

// A string available in all three languages. Used by data files (menu, faq).
export type Loc = Record<Lang, string>;

export function isLang(value: unknown): value is Lang {
  return LANGS.some((l) => l.code === value);
}
