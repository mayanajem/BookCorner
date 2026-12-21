import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { request } from "./api";

/** @typedef {(typeof import("../data/sampleBooks").sampleBooks)[number]} Book */
/** @typedef {Omit<Book, "id" | "color">} BookInput */
/** @type {import("react").Context<{
 *   books: Book[],
 *   loading: boolean,
 *   loadError: string,
 *   reload: () => void,
 *   addBook: (input: BookInput) => Promise<void>,
 *   editBook: (id: string, input: BookInput) => Promise<void>,
 *   deleteBook: (id: string) => Promise<void>
 * } | null>} */
const BooksContext = createContext(null);

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const { token, logout } = useAuth();

  async function libraryRequest(path, method, body) {
    try {
      return await request("/books" + path, method, body, token);
    } catch (error) {
      if (error.status === 401) logout();
      throw error;
    }
  }

  const [retry, setRetry] = useState(0);

  function reload() {
    setLoading(true);
    setLoadError("");
    setRetry(count => count + 1);
  }

  useEffect(() => {
    if (!token) return;
    request("/books", "GET", undefined, token)
      .then(data => setBooks(data.books))
      .catch(error => {
        if (error.status === 401) logout();
        else setLoadError(error.message);
      })
      .finally(() => setLoading(false));
  }, [token, retry, logout]);

  async function addBook(input) {
    const { book } = await libraryRequest("", "POST", input);
    setBooks(current => [book, ...current]);
  }

  async function editBook(id, input) {
    const { book } = await libraryRequest("/" + id, "PUT", input);
    setBooks(current => current.map(item => item.id === id ? book : item));
  }

  async function deleteBook(id) {
    await libraryRequest("/" + id, "DELETE");
    setBooks(current => current.filter(item => item.id !== id));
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
