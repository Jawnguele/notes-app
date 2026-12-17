import NoteCard from "../components/NoteCard.jsx";

export default function Home({ notes, onTogglePin, onDelete }) {
  if (notes.length === 0) return <p>No notes yet.</p>;
  return notes.map((note) => (
    <NoteCard key={note.id} note={note} onTogglePin={onTogglePin} onDelete={onDelete} />
  ));
}
