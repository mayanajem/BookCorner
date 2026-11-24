import { z } from "zod";
import { bookSchema } from "../schemas/bookSchema.js";

export const libraryKey = "bookcorner-library";

const savedBook = bookSchema.and(z.object({
  id: z.string().min(1),
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
}));

const librarySchema = z.array(savedBook).refine(
  (books) => new Set(books.map((book) => book.id)).size === books.length,
);

export async function loadLibrary(storage, sampleBooks) {
  const saved = await storage.getItem(libraryKey);
  if (saved === null) return sampleBooks;
  return librarySchema.parse(JSON.parse(saved));
}

export async function saveLibrary(storage, books) {
  await storage.setItem(libraryKey, JSON.stringify(librarySchema.parse(books)));
}
