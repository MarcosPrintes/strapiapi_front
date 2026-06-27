import { strapiFetch } from "@/services/strapi/strapi-client";
import type {
  StrapiV4ArticleAttributes,
  StrapiV4Entity,
  StrapiV4Response,
  StrapiV5Article,
} from "@/services/strapi/types";

export interface Article {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

type StrapiArticleItem = StrapiV5Article | StrapiV4Entity<StrapiV4ArticleAttributes>;

function mapStrapiArticle(item: StrapiArticleItem): Article {
  if ("attributes" in item) {
    return {
      id: String(item.id),
      title: item.attributes.title,
      content: item.attributes.content ?? "",
      createdAt: item.attributes.createdAt,
    };
  }

  return {
    id: item.documentId ?? String(item.id),
    title: item.title,
    content: item.content ?? "",
    createdAt: item.createdAt,
  };
}

export async function getArticles(): Promise<Article[]> {
  const response = await strapiFetch<StrapiV4Response<StrapiArticleItem[]>>(
    "/api/articles",
  );

  return response.data.map(mapStrapiArticle);
}
