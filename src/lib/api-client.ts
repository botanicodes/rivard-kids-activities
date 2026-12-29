export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const api = {
  async get<T = unknown>(url: string, init?: RequestInit): Promise<T> {
    const response = await fetch(url, {
      ...init,
      headers: { Accept: 'application/json', ...init?.headers },
      // Always grab the latest list so edits show up right away.
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new ApiError(
        `Request to ${url} failed (${response.status})`,
        response.status,
      );
    }

    return (await response.json()) as T;
  },
};
