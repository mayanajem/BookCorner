// Cover references from Open Library. Page counts vary by edition.
export const popularBooks = [
  { title: "Atomic Habits", author: "James Clear", genre: "Self-development", totalPages: 320, cover: "id/12886417" },
  { title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", totalPages: 208, cover: "id/15091614" },
  { title: "The Silent Patient", author: "Alex Michaelides", genre: "Mystery", totalPages: 336, cover: "id/8415060" },
  { title: "The Midnight Library", author: "Matt Haig", genre: "Fantasy", totalPages: 304, cover: "id/15164860" },
  { title: "Dune", author: "Frank Herbert", genre: "Science fiction", totalPages: 896, cover: "id/15110282" },
  { title: "Piranesi", author: "Susanna Clarke", genre: "Fantasy", totalPages: 272, cover: "id/10226290" },
  { title: "The Hunger Games", author: "Suzanne Collins", genre: "Dystopian", totalPages: 384, cover: "id/15261616" },
  { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", totalPages: 320, cover: "id/15154719" },
  { title: "1984", author: "George Orwell", genre: "Dystopian", totalPages: 328, cover: "id/8579180" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", totalPages: 320, cover: "id/11065702" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", totalPages: 180, cover: "id/8458093" },
  { title: "It Ends with Us", author: "Colleen Hoover", genre: "Romance", totalPages: 384, cover: "id/12916657" },
  { title: "The Psychology of Money", author: "Morgan Housel", genre: "Finance", totalPages: 256, cover: "id/15256769" },
  { title: "The Book Thief", author: "Markus Zusak", genre: "Historical fiction", totalPages: 576, cover: "id/9248640" },
  { title: "Project Hail Mary", author: "Andy Weir", genre: "Science fiction", totalPages: 496, cover: "id/12455001" },
  { title: "The Fault in Our Stars", author: "John Green", genre: "Romance", totalPages: 336, cover: "isbn/9780525478812" },
  { title: "Pride and Prejudice", author: "Jane Austen", genre: "Classic", totalPages: 480, cover: "id/12645114" },
  { title: "The Kite Runner", author: "Khaled Hosseini", genre: "Fiction", totalPages: 400, cover: "id/12728870" },
];

export function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function findPopularBook(title, author) {
  return popularBooks.find(book =>
    normalize(title) === normalize(book.title) && normalize(author) === normalize(book.author)
  );
}
