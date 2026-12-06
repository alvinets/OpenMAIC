import { supportedLocales } from './locales';

export type Locale = (typeof supportedLocales)[number]['code'];

/**
 * The interface language a first-time visitor starts in.
 *
 * This is a Hong Kong deployment: new visitors land on Traditional Chinese as
 * written in Hong Kong, with Cantonese speech. The locale cookie and
 * `Accept-Language` still win, so a `zh-CN` or English browser keeps its own.
 */
export const defaultLocale: Locale = 'zh-HK';

/** A supported locale code exactly as given, or undefined for anything else. */
export function supportedLocaleOf(value: unknown): Locale | undefined {
  return typeof value === 'string' && supportedLocales.some((locale) => locale.code === value)
    ? (value as Locale)
    : undefined;
}
