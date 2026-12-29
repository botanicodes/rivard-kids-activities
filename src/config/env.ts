const createEnv = () => {
  const baseUrl = import.meta.env.BASE_URL;

  return {
    /**
     * Where the activity list is loaded from. Defaults to the JSON file that
     * ships with the app (public/data/activities.json). Set VITE_ACTIVITIES_URL
     * at build time to load from somewhere else, e.g. a raw GitHub Gist URL.
     */
    ACTIVITIES_URL:
      (import.meta.env.VITE_ACTIVITIES_URL as string | undefined) ||
      `${baseUrl}data/activities.json`,
  };
};

export const env = createEnv();
