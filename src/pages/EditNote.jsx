import { useNavigate, useParams } from "react-router-dom";
import NoteForm from "../components/NoteForm.jsx";
import { useNotes } from "../context/NotesContext.jsx";

export default function EditNote() {
  const { notes, updateNote } = useNotes();
  const { id } = useParams();
  const navigate = useNavigate();
  const note = notes.find((n) => String(n.id) === id);
  if (!note) return <p>That note does not exist.</p>;

  function handleSubmit(values) {
    updateNote(note.id, values);
    navigate(`/note/${note.id}`);
  }
  return (
    <>
      <h1>Edit note</h1>
      <NoteForm key={note.id} initial={note} submitLabel="Save changes" onSubmit={handleSubmit} />
    </>
  );
}
