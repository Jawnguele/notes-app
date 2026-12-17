import { useParams } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";

// The note named in the address, with everything else from useNotes.
export function useNote() {
  const { id } = useParams();
  const context = useNotes();
  return { ...context, note: context.allNotes.find((note) => note._id === id) };
}
