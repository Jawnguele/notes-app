import { Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";

export default function NoteCard({ note }) {
  const { togglePin, deleteNote, savingId } = useNotes();
  const saving = savingId === note.id;
  return (
    <article className={note.pinned ? "card pinned" : "card"}>
      <h3>
        <Link to={`/note/${note.id}`}>{note.title}</Link>
      </h3>
      <p>{note.body}</p>
      <div className="row">
        <button className="plain" disabled={saving} onClick={() => togglePin(note)}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>
        <button className="plain" disabled={saving} onClick={() => deleteNote(note.id)}>
          Delete
        </button>
        {saving && <span role="status">Saving...</span>}
      </div>
    </article>
  );
}
