import NoteCard from "../components/NoteCard.jsx";
import NoteForm from "../components/NoteForm.jsx";

export default function Home({ notes, onAdd, onTogglePin, onDelete }) {
  return (
    <>
      <NoteForm onSubmit={onAdd} />
      {notes.length === 0 && <p>No notes yet. Add your first one above.</p>}
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onTogglePin={onTogglePin} onDelete={onDelete} />
      ))}
    </>
  );
}
