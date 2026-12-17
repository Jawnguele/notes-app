import { Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";

export default function Header() {
  const { allNotes } = useNotes();
  const pinned = allNotes.filter((note) => note.pinned).length;
  return (
    <header className="header">
      <strong>Notes App</strong>
      <Link to="/">Notes ({allNotes.length})</Link>
      <span>{pinned} pinned</span>
    </header>
  );
}
