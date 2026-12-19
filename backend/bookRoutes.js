const express = require("express");
const prisma = require("./database");
const { validate, bookSchema } = require("./validation");

const router = express.Router();

router.get("/", async (req, res) => {
  const books = await prisma.book.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "desc" },
  });
  res.json({ books });
});

router.get("/:id", async (req, res) => {
  const book = await prisma.book.findUniqueOrThrow({
    where: { id: req.params.id, userId: req.userId },
  });
  res.json({ book });
});

router.post("/", validate(bookSchema), async (req, res) => {
  const book = await prisma.book.create({
    data: {
      ...req.body,
      userId: req.userId,
      reviewedAt: req.body.review ? new Date() : null,
    },
  });
  res.status(201).json({ book });
});

router.put("/:id", validate(bookSchema), async (req, res) => {
  const where = { id: req.params.id, userId: req.userId };
  const previous = await prisma.book.findUniqueOrThrow({ where });
  const data = req.body;
  // Updating the current page shouldn't move an old review to the top.
  if (previous.review !== data.review) {
    data.reviewedAt = data.review ? new Date() : null;
  }
  const book = await prisma.book.update({ where, data });
  res.json({ book });
});

router.delete("/:id", async (req, res) => {
  await prisma.book.delete({
    where: { id: req.params.id, userId: req.userId },
  });
  res.json({ message: "Book deleted." });
});

module.exports = router;
