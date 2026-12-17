import { createContext, useContext, useEffect } from "react";
import { useFetch } from "../hooks/useFetch.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  // null means nothing has ever been saved. An empty list means the user deleted everything.
  const [saved, setNotes] = useLocalStorage("notes", null);
  const starter = useFetch(saved === null ? "/notes.json" : null);

  useEffect(() => {
    if (starter.data) setNotes((current) => current ?? starter.data);
  }, [starter.data, setNotes]);

  const notes = saved ?? [];
  const change = (fn) => setNotes((list) => fn(list ?? []));

  const addNote = (values) => change((list) => [{ ...values, id: Date.now() }, ...list]);
  const updateNote = (id, values) =>
    change((list) => list.map((n) => (n.id === id ? { ...n, ...values } : n)));
  const togglePin = (id) =>
    change((list) => list.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));
  const deleteNote = (id) => change((list) => list.filter((n) => n.id !== id));

  const value = { notes, loading: starter.loading, error: starter.error, addNote, updateNote, togglePin, deleteNote };
  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) throw new Error("useNotes must be used inside <NotesProvider>");
  return context;
}
