export type Locale = "fa" | "en";

export function localizedPath(locale: Locale, pathname: string): string {
  const pathWithoutEnglishPrefix = pathname.replace(/^\/en(?=\/|$)/, "") || "/";

  if (locale === "en") {
    return pathWithoutEnglishPrefix === "/"
      ? "/en"
      : `/en${pathWithoutEnglishPrefix}`;
  }

  return pathWithoutEnglishPrefix;
}
