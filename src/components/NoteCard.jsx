import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotes } from "../context/NotesContext.jsx";

export default function NoteCard({ note }) {
  const { togglePin, deleteNote, savingId } = useNotes();
  const { user } = useAuth();
  const isMine = Boolean(user) && note.ownerId === user.id;
  const saving = savingId === note._id;
  return (
    <article className={note.pinned ? "card pinned" : "card"}>
      <h3>
        <Link to={`/note/${note._id}`}>{note.title}</Link>
      </h3>
      <p>{note.body}</p>
      {isMine && (
        <div className="row">
          <button className="plain" disabled={saving} onClick={() => togglePin(note)}>
            {note.pinned ? "Unpin" : "Pin"}
          </button>
          <button className="plain" disabled={saving} onClick={() => deleteNote(note._id)}>
            Delete
          </button>
          {saving && <span role="status">Saving...</span>}
        </div>
      )}
    </article>
  );
}
