import { Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext.jsx";

export default function NoteCard({ note }) {
  const { togglePin, deleteNote } = useNotes();
  return (
    <article className={note.pinned ? "card pinned" : "card"}>
      <h3>
        <Link to={`/note/${note.id}`}>{note.title}</Link>
      </h3>
      <p>{note.body}</p>
      <div className="row">
        <button className="plain" onClick={() => togglePin(note.id)}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>
        <button className="plain" onClick={() => deleteNote(note.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
