function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export function getApiToken(): string {
  return getRequiredEnv("API_TOKEN");
}
  
export function getStrapiUrl(): string {
  return getRequiredEnv("STRAPI_URL").replace(/\/$/, "");
}

export function getStrapiApiToken(): string {
  return getRequiredEnv("STRAPI_API_TOKEN");
}
