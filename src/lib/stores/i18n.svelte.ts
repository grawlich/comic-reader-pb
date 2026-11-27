// SvelteKit utils
import { get, writable } from "svelte/store";

// Utils
import { getLanguageDirection } from "#lib/utils/i18n.ts";
import { PersistedState } from "runed";
import { filter } from "lodash-es";

// Browser settings
export const defaultLocale: PersistedState<string> = new PersistedState("default_locale", "en")
export const currentLocale: PersistedState<string> = new PersistedState("current_locale", "en")

// Helper for setting the default locale
export function setDefaultLocale(value: any): void {
  defaultLocale.current = value
}

// Helper for setting the current locale
export function setLocale(value: any): void {
  currentLocale.current = value
  if (document) {
    document.documentElement.lang = value
    document.documentElement.dir = getLanguageDirection(value)
    document.cookie = `locale=${value}; Path=/; SameSite=Strict`
  }
}

// Helper for reducing server locales to a string array
export function getAppLocaleCodes(data: Record<string, any>) {
  // Initialize new array
  let codes: Array<string> = [];

  // Reject malformed data
  if (!data || typeof data != "object") return;

  // Remap locale objects to string code
  data.map((obj: Record<string, string>)=>{
    codes.push(obj.code);
  });

  // Return new array
  return codes;
}

// Helper to get translation values from response
export function getRecordTranslation(data: Record<string, any>, key: string) {
  // If the provided key contains an object
  if (typeof data?.[key] === "object") {
    // Return translation or fallback translation
    return data?.[key]?.[currentLocale?.current] || data?.[key]?.[defaultLocale?.current]
  }

  // Return the plain value
  return data?.[key];
}

// Set up for app message for global access
const app_messages = writable<Record<string, any> | null>(null);

export function setMessages(data: Record<string, any>) {
  app_messages.set(data);
}

// Helper to get translation values for app text
export function getAppTranslation(value: string, key: string = "slug") {
  const data = get(app_messages);
  if (!data) return value;
  const record = filter(data, [key, value])?.[0];
  return getRecordTranslation(record, "value");
}