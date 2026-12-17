import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotes } from "../context/NotesContext.jsx";

export default function Header() {
  const { allNotes } = useNotes();
  const { user, logout } = useAuth();
  const pinned = allNotes.filter((note) => note.pinned).length;
  return (
    <header className="header">
      <strong>Notes App</strong>
      <Link to="/">Notes ({allNotes.length})</Link>
      <span>{pinned} pinned</span>
      <span className="spacer" />
      {user ? (
        <>
          <span>Hello, {user.email}</span>
          <button onClick={logout}>Log out</button>
        </>
      ) : (
        <Link to="/login">Log in</Link>
      )}
    </header>
  );
}
