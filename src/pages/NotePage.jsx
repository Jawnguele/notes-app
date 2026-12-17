import { Link } from "react-router-dom";
import LoadError from "../components/LoadError.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNote } from "../hooks/useNote.js";

export default function NotePage() {
  const { note, loading, error, retry } = useNote();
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
