import type { Document } from "./db.js";

const cache = new Map<string, Document[]>();

export function getCachedDocuments(query: string): Document[] | undefined {
  return cache.get(query);
}

export function cacheDocuments(query: string, documents: Document[]): void {
  cache.set(query, documents);
}
