import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { sampleBooks } from "../data/sampleBooks";
import { loadLibrary, saveLibrary } from "../utils/libraryStorage";

/** @typedef {(typeof sampleBooks)[number]} Book */
/** @typedef {Omit<Book, "id" | "color">} BookInput */
/** @type {import("react").Context<{
 *   books: Book[],
 *   loading: boolean,
 *   loadError: string,
 *   reload: () => Promise<void>,
 *   addBook: (input: BookInput) => Promise<void>,
 *   editBook: (id: string, input: BookInput) => Promise<void>,
 *   deleteBook: (id: string) => Promise<void>
 * } | null>} */
const BooksContext = createContext(null);

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const saving = useRef(false);

  function loadBooks() {
    return loadLibrary(AsyncStorage, sampleBooks)
      .then(setBooks)
      .catch(() => setLoadError("Could not load your library. Try again."))
      .finally(() => setLoading(false));
  }

  async function reload() {
    setLoading(true);
    setLoadError("");
    await loadBooks();
  }

  useEffect(() => {
    void loadBooks();
  }, []);

  async function updateBooks(nextBooks) {
    if (loading || loadError || saving.current) {
      throw new Error("The library is busy.");
    }
    saving.current = true;
    try {
      await saveLibrary(AsyncStorage, nextBooks);
      setBooks(nextBooks);
    } finally {
      saving.current = false;
    }
  }

  function addBook(input) {
    return updateBooks([
      ...books,
      { ...input, id: String(Date.now()), color: "#506E67" },
    ]);
  }

  function editBook(id, input) {
    return updateBooks(books.map((book) => (
      book.id === id ? { ...book, ...input } : book
    )));
  }

  function deleteBook(id) {
    return updateBooks(books.filter((book) => book.id !== id));
  }

  return (
    <BooksContext.Provider value={{ books, loading, loadError, reload, addBook, editBook, deleteBook }}>
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const library = useContext(BooksContext);
  if (!library) throw new Error("The book screens need BooksProvider.");
  return library;
}
