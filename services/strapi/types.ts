export interface StrapiV4Entity<T> {
  id: number;
  attributes: T;
}

export interface StrapiV4Response<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export interface StrapiV5Article {
  id: number;
  documentId: string;
  title: string;
  content?: string;
  createdAt: string;
}

export interface StrapiV4ArticleAttributes {
  title: string;
  content?: string;
  createdAt: string;
}
