import { Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";

export default function Header() {
  const { notes } = useNotes();
  const pinned = notes.filter((note) => note.pinned).length;
  return (
    <header className="header">
      <strong>Notes App</strong>
      <Link to="/">Notes ({notes.length})</Link>
      <span>{pinned} pinned</span>
    </header>
  );
}
