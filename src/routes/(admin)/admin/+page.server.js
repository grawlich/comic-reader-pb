import { redirect } from '@sveltejs/kit'

export const load = async (event) => {
  if (event.locals.db.authStore.isValid) throw redirect(303, "/admin/dashboard");
}

export const actions = {
  login: async (event) => {
    const data = await event.request.formData();
    const email = data.get("email");
    const password = data.get("password");

    try {
      await event.locals.db.collection('_superusers').authWithPassword(
        email,
        password,
      );
    } catch (error) {
      console.error(error)
    }
  },
  logout: async (event) => {
    event.locals.db.authStore.clear();
		event.locals.user = undefined;
  }
}