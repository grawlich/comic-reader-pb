// SvelteKit utils
import { sequence, type Handle } from '@sveltejs/kit/hooks';

// Utils
import { getLanguage } from '#lib/utils/i18n.ts';
import { currentLocale, defaultLocale } from '#lib/stores/i18n.svelte.ts';

// Environment variables
import { API_URL } from '$app/env/public';

// Database connection
import { mapResponse } from '#lib/utils/pb.ts';
import PocketBase from 'pocketbase';

// Main request handler
const handleRequest: Handle = async ({ event, resolve }) => {
	// New PocketBase connection
	const db = new PocketBase(API_URL);
	
	// Assign connection globally (per request)
	event.locals.db = db;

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

		const locales = response;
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

	return resolve(event);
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
	console.log(localeParam)
	const locale = getLanguage(localeParam || event.cookies.get("locale") || currentLocale.current || defaultLocale.current)
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%locale.lang%', locale?.code).replace('%locale.dir%', locale?.direction)
	})
}

// Resolve events
export const handle: Handle = sequence(handleRequest, handleThemes, handleLocale);