const { Buffer } = require("node:buffer");
const { z } = require("zod");

const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase().email("Enter a valid email.").max(254),
  password: z.string().min(8, "Use at least 8 characters.").refine(
    (password) => Buffer.byteLength(password) <= 72,
    "Please use a shorter password."
  ),
});

const registerSchema = loginSchema.extend({
  name: z.string().trim().min(1, "Enter your name.").max(80),
});

const bookSchema = z.strictObject({
  title: z.string().trim().min(1, "Enter a title.").max(120),
  author: z.string().trim().min(1, "Enter the author's name.").max(100),
  genre: z.string().trim().min(1, "Enter a genre.").max(60),
  status: z.enum(["Want to read", "Reading", "Finished"]),
  totalPages: z.int32().positive("Total pages must be greater than zero."),
  currentPage: z.int32().nonnegative().default(0),
  rating: z.number().int().min(1).max(5).nullable().default(null),
  notes: z.string().trim().max(2000).default(""),
  favorite: z.boolean().default(false),
  quote: z.string().trim().max(500).default(""),
  review: z.string().trim().max(2000).default(""),
  color: z.string().regex(/^#[0-9a-f]{6}$/i, "Use a hex color.").default("#506E67"),
}).refine((book) => book.currentPage <= book.totalPages, {
  path: ["currentPage"],
  message: "The current page cannot exceed the total pages.",
});

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const issue = result.error.issues[0];
      return res.status(400).json({ error: issue.message, field: issue.path[0] });
    }
    req.body = result.data;
    next();
  };
}

module.exports = { validate, registerSchema, loginSchema, bookSchema };
