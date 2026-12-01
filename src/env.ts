// SvelteKit utils
import { defineEnvVars } from '@sveltejs/kit/env';

// Variables
export const variables = defineEnvVars({
	NODE_ENV: { public: true },
  ORIGIN: {
    public: true,
    schema: (input) => input ?? ''
  },
  API_URL: {
    public: true,
    schema: (input) => input ?? ''
  },
});