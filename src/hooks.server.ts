// SvelteKit utils
import { redirect } from '@sveltejs/kit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';

// Utils
import { getLanguage } from '#lib/utils/i18n.ts';
import { currentLocale, defaultLocale } from '#lib/stores/i18n.svelte.ts';

// Environment variables
import { API_URL, NODE_ENV } from '$app/env/public';

// Database connection
import PocketBase from 'pocketbase';
import { mapResponse, serializeNonPOJOs } from '#lib/utils/pb.ts';

// Main request handler
const handleRequest: Handle = async ({ event, resolve }) => {
	// New PocketBase connection
	event.locals.db = new PocketBase(API_URL);

	// Check for existing auth session
	event.locals.db.authStore.loadFromCookie(event.request.headers.get('cookie') || '');

	if (event.locals.db.authStore.isValid) {
		await event.locals.db.collection('_superusers').authRefresh();
		event.locals.user = serializeNonPOJOs(event.locals.db.authStore.model);
	} else {
		event.locals.db.authStore.clear();
		event.locals.user = undefined;
	}

	// Get global settings
	try {
		const response = await event.locals.db.collection("globals").getOne("1", {
			expand: "app_locale"
		});

		const settings = mapResponse([response])?.[0];
		event.locals.settings = settings;
	} catch (error) {
		console.error(error);
	}

	// Get app locales
	try {
		const response = await event.locals.db.collection("locales").getFullList();

		const locales = response.map((item) => {
			return item?.code
		})
		event.locals.locales = locales;
	} catch (error) {
		console.error(error);
	}

	// Get app translations
	try {
		const response = await event.locals.db.collection("app_messages").getFullList();

		const app_messages = response;
		event.locals.app_messages = app_messages;
	} catch (error) {
		console.error(error);
	}

	if (!event.locals.db.authStore.isValid && event.url.pathname.includes("/admin") && event.url.pathname != "/admin") {
		throw redirect(303, "/");
	}

	const response = await resolve(event);

	response.headers.set('set-cookie', event.locals.db.authStore.exportToCookie({
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: 'lax',
  }));

	return response;
};

// Add theme to HTML
const handleThemes: Handle = async ({ event, resolve }) => {
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace("%data.theme%", "comix-cleric")
	})
}

// Add locale to HTML
const handleLocale: Handle = ({ event, resolve }) => {
	const localeParam = event.url.searchParams.get("lang");
	console.log(event.cookies.get("locale"))
	const locale = getLanguage(localeParam || event.cookies.get("locale") || currentLocale.current || defaultLocale.current)
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%locale.lang%', locale?.code).replace('%locale.dir%', locale?.direction)
	})
}

// Resolve events
export const handle: Handle = sequence(handleRequest, handleThemes, handleLocale);