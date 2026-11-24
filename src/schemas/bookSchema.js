import { z } from "zod";

export const statuses = ["Want to read", "Reading", "Finished"];

export const bookSchema = z.object({
  title: z.string().trim().min(1, "Enter a book title.").max(120, "Use 120 characters or fewer."),
  author: z.string().trim().min(1, "Enter the author's name.").max(100, "Use 100 characters or fewer."),
  genre: z.string().trim().min(1, "Enter a genre.").max(60, "Use 60 characters or fewer."),
  status: z.enum(statuses),
  totalPages: z.number("Enter a valid page total.").int("Use a whole number for total pages.").positive("Total pages must be greater than zero."),
  currentPage: z.number("Enter a valid current page.").int("Use a whole number for the current page.").min(0, "The current page cannot be negative."),
  rating: z.number("Enter a rating from 1 to 5.").int("Use a whole number for the rating.").min(1, "Rate from 1 to 5.").max(5, "Rate from 1 to 5.").optional(),
  notes: z.string().trim().max(2000, "Use 2,000 characters or fewer for notes."),
  favorite: z.boolean().optional(),
  quote: z.string().trim().max(500, "Use 500 characters or fewer for a quote.").optional(),
  review: z.string().trim().max(2000, "Use 2,000 characters or fewer for a review.").optional(),
  reviewedAt: z.iso.datetime().optional(),
}).refine((book) => book.currentPage <= book.totalPages, {
  path: ["currentPage"],
  message: "The current page cannot exceed total pages.",
});
