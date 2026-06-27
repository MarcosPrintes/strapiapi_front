import { headers } from "next/headers";

import { getApiToken } from "@/lib/env";
import type { Article } from "@/services/articles/articles.service";

interface ArticlesResponse {
  data: Article[];
  error?: string;
}

async function fetchArticles(): Promise<
  { articles: Article[] } | { error: string }
> {
  const headersList = await headers();
  const host = headersList.get("host") ?? "localhost:3000";
  const protocol = process.env.NODE_ENV === "production" ? "https" : "http";

  const response = await fetch(`${protocol}://${host}/articles`, {
    headers: { auth: getApiToken() },
    cache: "no-store",
  });

  const body = (await response.json()) as ArticlesResponse;

  if (!response.ok) {
    return { error: body.error ?? `HTTP ${response.status}` };
  }

  return { articles: body.data };
}

export default async function Home() {
  const result = await fetchArticles();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-2xl font-semibold">Articles</h1>

      {"error" in result ? (
        <p className="text-red-600">{result.error}</p>
      ) : result.articles.length === 0 ? (
        <p className="text-zinc-500">Nenhum artigo encontrado.</p>
      ) : (
        <ul className="space-y-4">
          {result.articles.map((article) => (
            <li key={article.id} className="rounded-lg border p-4">
              <h2 className="font-medium">{article.title}</h2>
              {article.content ? (
                <p className="mt-2 text-sm text-zinc-600">{article.content}</p>
              ) : null}
              <time className="mt-2 block text-xs text-zinc-400">
                {article.createdAt}
              </time>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
