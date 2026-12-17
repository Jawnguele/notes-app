import { Link } from "react-router-dom";
import LoadError from "../components/LoadError.jsx";
import NoteCard from "../components/NoteCard.jsx";
import NoteForm from "../components/NoteForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotes } from "../context/NotesContext.jsx";

export default function Home() {
  const { notes, loading, error, retry, saveError, query, setQuery, savingId, addNote } =
    useNotes();
  const { user } = useAuth();
  return (
    <>
      {user ? (
        <NoteForm onSubmit={addNote} saving={savingId === "new"} />
      ) : (
        <p>
          <Link to="/login">Log in</Link> to add your own notes.
        </p>
      )}
      <label className="field">
        <span>Search</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      {saveError && (
        <p className="error" role="alert">
          {saveError}
        </p>
      )}
      {loading && <p>Loading notes...</p>}
      {error && <LoadError message={error} onRetry={retry} />}
      {!loading && !error && notes.length === 0 && (
        <p>{query ? `Nothing matches "${query}".` : "No notes yet. Add your first one above."}</p>
      )}
      {!error && notes.map((note) => <NoteCard key={note._id} note={note} />)}
    </>
  );
}
