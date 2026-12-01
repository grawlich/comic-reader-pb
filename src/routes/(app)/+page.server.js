// Utils
import { currentLocale } from '#lib/stores/i18n.svelte.js';
import { getFullList } from '#lib/utils/pb.js';

// SvelteKit load function
export const load = async (event) => {
  // Initial response object
  let records = {};

  // Fetch records
  /* TODO: For testing only, chenge fetch method later.*/
  try {
    // Genres
    records.genres = await getFullList(event, "genres", "title." + currentLocale.current);

    // Comics Series
    records.comics_series = await getFullList(event, "comics_series", "-date_published", "genres");

    // Comics Volumes
    records.comics_volumes = await getFullList(event, "comics_volumes", "-date_published");

    // Comics Chapters
    records.comics_chapters = await getFullList(event, "comics_chapters", "-date_published");

    // Comics
    records.comics = await getFullList(event, "comics", "-date_published", "type");

    // Comics Types
    records.comics_types = await getFullList(event, "comics_types");

    // Comics Tags
    records.comics_tags = await getFullList(event, "comics_tags");

    // Return values
    return { ...records };
  } catch (error) {
    console.error(error);
  }
};