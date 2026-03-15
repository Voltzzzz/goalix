export async function fetchJson<T>(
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
    throw new Error(`Football API request failed with ${response.status}`);
  }

  return (await response.json()) as T;
}
