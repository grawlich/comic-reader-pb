// -- Language and locale-related functions and helpers -- //

// Types
type I18nLanguage = {
  code: string | undefined,
  name: string | undefined,
  direction: string | undefined
};

// Get language reading direction
export function getLanguageDirection(localeCode: string) {
  let locale = new Intl.Locale(localeCode);

  // Current spec (unsupported in Brave)
  if (typeof locale.getTextInfo === 'function') {
    return locale.getTextInfo().direction;
  }

  // Fallback to working spec
  if (locale.textInfo) {
    return locale.textInfo.direction;
  }
}

// Gets a single locale in a specific language
export function getLanguage(localeCode: string, localeTarget?: string): I18nLanguage {
  return {
    code: localeCode,
    name: new Intl.DisplayNames([localeTarget ?? localeCode], { type: "language" }).of(localeCode),
    direction: getLanguageDirection(localeCode),
  };
}

// Gets all locales in a specific language
export function getAllLanguages(localeCodes: string[] = [], localeTarget: string): I18nLanguage[] {
  return localeCodes.map(code => getLanguage(code, localeTarget));
}

// Gets a single locale in its native language
export function getLanguageNative(localeCode: string) {
  return {
    code: localeCode,
    name: new Intl.DisplayNames([localeCode], { type: "language" }).of(localeCode),
    direction: getLanguageDirection(localeCode),
  };
}

// Gets all locales in their native languages
export function getAllLanguagesNative(localeCodes: string[] = []): I18nLanguage[] {
  return localeCodes.map(code => getLanguageNative(code));
}

// Get date in relative time
export function getRelativeDate(date: string, localeCode: string) {
  return new Date(date).toLocaleString(localeCode);
}