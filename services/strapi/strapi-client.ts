import { getStrapiApiToken, getStrapiUrl } from "@/lib/env";

export class StrapiClientError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "StrapiClientError";
  }
}

export async function strapiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const url = `${getStrapiUrl()}${path}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getStrapiApiToken()}`,
      ...options?.headers,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();

    throw new StrapiClientError(
      response.status,
      `Strapi request failed (${response.status}): ${body}`,
    );
  }

  return response.json() as Promise<T>;
}
