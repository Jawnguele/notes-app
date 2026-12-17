import NoteCard from "../components/NoteCard.jsx";
import NoteForm from "../components/NoteForm.jsx";
import { useNotes } from "../context/NotesContext.jsx";

export default function Home() {
  const { notes, loading, error, addNote } = useNotes();
  return (
    <>
      <NoteForm onSubmit={addNote} />
      {loading && <p>Loading notes...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && notes.length === 0 && <p>No notes yet. Add your first one above.</p>}
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </>
  );
}
