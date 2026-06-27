import { NextResponse } from "next/server";

import { createAuthenticatedHandler } from "@/services/api/create-authenticated-handler";
import { getArticles } from "@/services/articles/articles.service";
import { StrapiClientError } from "@/services/strapi/strapi-client";

export const GET = createAuthenticatedHandler(async () => {
  try {
    const articles = await getArticles();

    return NextResponse.json({ data: articles });
  } catch (error) {
    if (error instanceof StrapiClientError) {
      return NextResponse.json(
        { error: "Failed to fetch articles from Strapi" },
        { status: 502 },
      );
    }

    throw error;
  }
});
