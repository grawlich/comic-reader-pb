export const load = async ({ locals }) => {
  return {
    settings: locals.settings,
    locales: locals.locales,
    app_messages: locals.app_messages
  }
}