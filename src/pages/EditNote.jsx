import { useNavigate, useParams } from "react-router-dom";
import LoadError from "../components/LoadError.jsx";
import NoteForm from "../components/NoteForm.jsx";
import { useNotes } from "../context/NotesContext.jsx";

export default function EditNote() {
  const { allNotes, loading, error, retry, savingId, saveError, updateNote } = useNotes();
  const { id } = useParams();
  const navigate = useNavigate();
  const note = allNotes.find((n) => String(n._id) === id);
  if (loading) return <p>Loading note...</p>;
  if (error) return <LoadError message={error} onRetry={retry} />;
  if (!note) return <p>That note does not exist.</p>;

  async function handleSubmit({ title, body, pinned, category }) {
    const saved = await updateNote(note._id, { title, body, pinned, category });
    if (saved) navigate(`/note/${note._id}`);
    return saved;
  }
  return (
    <>
      <h1>Edit note</h1>
      {saveError && (
        <p className="error" role="alert">
          {saveError}
        </p>
      )}
      <NoteForm
        saving={savingId === note._id}
        key={note._id}
        initial={note}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
      />
    </>
  );
}
