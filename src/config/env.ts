const createEnv = () => {
  const baseUrl = import.meta.env.BASE_URL;

  return {
    /**
     * Where the lists are loaded from. Defaults to the JSON files that ship with
     * the app (public/data/*.json). Set VITE_ACTIVITIES_URL or VITE_CHORES_URL at
     * build time to load from somewhere else, e.g. a raw GitHub Gist URL.
     */
    ACTIVITIES_URL:
      (import.meta.env.VITE_ACTIVITIES_URL as string | undefined) ||
      `${baseUrl}data/activities.json`,
    CHORES_URL:
      (import.meta.env.VITE_CHORES_URL as string | undefined) ||
      `${baseUrl}data/chores.json`,
  };
};

export const env = createEnv();
