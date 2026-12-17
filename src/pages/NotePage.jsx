import { Link, useParams } from "react-router-dom";
import LoadError from "../components/LoadError.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotes } from "../context/NotesContext.jsx";

export default function NotePage() {
  const { allNotes, loading, error, retry } = useNotes();
  const { id } = useParams();
  const note = allNotes.find((n) => String(n._id) === id);
  const { user } = useAuth();
  if (loading) return <p>Loading note...</p>;
  if (error) return <LoadError message={error} onRetry={retry} />;
  if (!note) return <p>That note does not exist.</p>;
  return (
    <article className="card">
      <h2>{note.title}</h2>
      <p>{note.body}</p>
      <p className="muted">Category: {note.category ?? "none"}</p>
      {user && note.ownerId === user.id && (
        <Link to={`/note/${note._id}/edit`}>Edit this note</Link>
      )}
    </article>
  );
}
