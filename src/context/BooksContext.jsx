import { createContext, useContext, useState } from "react";
import { sampleBooks } from "../data/sampleBooks";

/** @typedef {(typeof sampleBooks)[number]} Book */
/** @typedef {Omit<Book, "id" | "color">} BookInput */
/** @type {import("react").Context<{
 *   books: Book[],
 *   addBook: (input: BookInput) => void,
 *   editBook: (id: string, input: BookInput) => void,
 *   deleteBook: (id: string) => void
 * } | null>} */
const BooksContext = createContext(null);

export function BooksProvider({ children }) {
  const [books, setBooks] = useState(sampleBooks);

  function addBook(input) {
    setBooks((current) => [
      ...current,
      { ...input, id: String(Date.now()), color: "#506E67" },
    ]);
  }

  function editBook(id, input) {
    setBooks((current) => current.map((book) => (
      book.id === id ? { ...book, ...input } : book
    )));
  }

  function deleteBook(id) {
    setBooks((current) => current.filter((book) => book.id !== id));
  }

  return (
    <BooksContext.Provider value={{ books, addBook, editBook, deleteBook }}>
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const library = useContext(BooksContext);
  if (!library) throw new Error("The book screens need BooksProvider.");
  return library;
}
