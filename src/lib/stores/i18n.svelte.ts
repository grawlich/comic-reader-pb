// Svelte utils
import { get, writable } from 'svelte/store'

// Utils
import { getLanguageDirection } from '#lib/utils/i18n.ts'
import { PersistedState } from 'runed'
import { filter } from 'lodash-es'

// Browser settings
export const defaultLocale: PersistedState<string> = new PersistedState('default_locale', 'en')
export const currentLocale: PersistedState<string> = new PersistedState('current_locale', 'en')

// Helper for setting the default locale
export function setDefaultLocale(localeCode: string): void {
  // Sets the store value
  defaultLocale.current = localeCode
}

// Helper for setting the current locale
export function setLocale(localeCode: string): void {
  // Sets the store value
  currentLocale.current = localeCode

  // If the DOM is available...
  if (document) {
    // Change the HTML lang attribute
    document.documentElement.lang = localeCode
    // Change the HTML dir(ection) attribute
    document.documentElement.dir = getLanguageDirection(localeCode)
    // Change/set a cookie for the new value
    document.cookie = `locale=${localeCode}; Path=/; SameSite=Strict;`
  }
}

// Helper for reducing server locales to a string array
export function getAppLocaleCodes(data: Record<string, any>) {
  // Reject unwanted data types
  if (!data || typeof data != 'object') return

  // Initialize new array
  let codes: Array<string> = []

  // Remap locale objects to string code
  data.map((obj: Record<string, string>)=>{
    // Push only the code string to the array
    codes.push(obj.code)
  })

  // Return new array
  return codes
}

// Helper to get translation values from record
export function getRecordTranslation(data: Record<string, any>, key: string) {
  // If the provided key contains an object
  if (typeof data?.[key] === 'object') {
    // Return translation or fallback translation
    return data?.[key]?.[currentLocale?.current] || data?.[key]?.[defaultLocale?.current]
  }

  // Return the plain value
  return data?.[key]
}

// Setup store for global access to app locales
const app_locales = writable<Record<string, any> | null>(null)

// Helper to build app locale store
export function setAppLocales(data: Record<string, any>) {
  // Set store
  app_locales.set(data)
}

// Helper to get app locale store
export function getAppLocales(): string[] {
  // Set store
  return get(app_locales)
}

// Setup store for global access to app messages
const app_translations = writable<Record<string, any> | null>(null)

// Helper to build app message store
export function setAppTranslations(data: Record<string, any>) {
  // Set store
  app_translations.set(data)
}

// Helper to get translation values for app text
export function getAppTranslation(value: string, key: string = 'slug') {
  // Use store as a data source
  const data = get(app_translations)

  // If the store is empty, return the provided value
  if (!data) return value
  
  // Use filter from `lodash` to match nested object data
  const record = filter(data, [key, value])?.[0]

  // Return translation value
  return getRecordTranslation(record, 'value')
}