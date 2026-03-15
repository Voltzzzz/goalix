export class ApiClientError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly url: string,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

type QueryValue = string | number | boolean | null | undefined;

export function buildUrl(
  baseUrl: string,
  params?: Record<string, QueryValue>,
) {
  const url = new URL(baseUrl);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === null || value === undefined || value === "") {
        continue;
      }

      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

export async function getJson<T>(
  input: string,
  init?: RequestInit & { next?: NextFetchRequestConfig },
) {
  const response = await fetch(input, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new ApiClientError(
      `TheSportsDB request failed with ${response.status}`,
      response.status,
      input,
    );
  }

  return (await response.json()) as T;
}
