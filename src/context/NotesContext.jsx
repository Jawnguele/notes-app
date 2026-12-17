import { createContext, useContext, useState } from "react";
import { api } from "../api.js";
import { getErrorMessage } from "../getErrorMessage.js";
import { useFetch } from "../hooks/useFetch.js";

const NotesContext = createContext(null);

// Pinned first, then newest first: the same order the server uses.
const inOrder = (a, b) =>
  Number(b.pinned) - Number(a.pinned) || b.createdAt.localeCompare(a.createdAt);
const replace = (list, saved) => list.map((note) => (note._id === saved._id ? saved : note));

export function NotesProvider({ children }) {
  const [query, setQuery] = useState("");
  const { data: allNotes, setData: setNotes, loading, error, retry } = useFetch("/notes", []);
  const wanted = query.trim().toLowerCase();
  const notes = allNotes
    .filter((note) => `${note.title} ${note.body}`.toLowerCase().includes(wanted))
    .sort(inOrder);
  // The id being saved, or "new" while a note is being added.
  const [savingId, setSavingId] = useState(null);
  const [saveError, setSaveError] = useState("");

  // Every change goes to the server first. The list only changes once the server agrees.
  async function save(id, request, updateList) {
    setSavingId(id);
    setSaveError("");
    try {
      const res = await request();
      setNotes((list) => updateList(list, res.data));
      return true;
    } catch (err) {
      setSaveError(getErrorMessage(err));
      return false;
    } finally {
      setSavingId(null);
    }
  }

  const addNote = (values) =>
    save(
      "new",
      () => api.post("/notes", values),
      (list, saved) => [...list, saved],
    );
  const updateNote = (id, values) => save(id, () => api.patch(`/notes/${id}`, values), replace);
  const togglePin = (note) => updateNote(note._id, { pinned: !note.pinned });
  const deleteNote = (id) =>
    save(
      id,
      () => api.delete(`/notes/${id}`),
      (list) => list.filter((note) => note._id !== id),
    );

  const value = {
    notes,
    allNotes,
    loading,
    error,
    retry,
    query,
    setQuery,
    savingId,
    saveError,
    addNote,
    updateNote,
    togglePin,
    deleteNote,
  };
  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) throw new Error("useNotes must be used inside <NotesProvider>");
  return context;
}
