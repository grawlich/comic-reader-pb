import { currentLocale } from '#lib/stores/i18n.svelte.js';
import { getFullList } from '#lib/utils/pb.js';

export const load = async (event) => {
  const genres = await getFullList(event, "genres", "-title_abbr." + currentLocale?.current + ",-title." + currentLocale?.current)

  return { genres }
}

export const actions = {
  create: async (event) =>{
    const data = await event.request.formData()
    const title = data?.get("title");
    const title_abbr = data?.get("title_abbr");
    const slug = data?.get("slug");
    const brief = data?.get("brief");
    const description = data?.get("description");

    try {
      await event.locals.db.collection("genres").create({
        title: JSON.parse(title ?? ""),
        title_abbr: JSON.parse(title_abbr ?? ""),
        slug,
        brief: JSON.parse(brief ?? ""),
        description: JSON.parse(description ?? "")
      })

      return { success: true }
    } catch (error) {
      console.error(error)
    }
  },
}