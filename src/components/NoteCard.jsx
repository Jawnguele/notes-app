import { Link } from "react-router-dom";

export default function NoteCard({ note, onTogglePin, onDelete }) {
  return (
    <article className={note.pinned ? "card pinned" : "card"}>
      <h3>
        <Link to={`/note/${note.id}`}>{note.title}</Link>
      </h3>
      <p>{note.body}</p>
      <div className="row">
        <button className="plain" onClick={() => onTogglePin(note.id)}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>
        <button className="plain" onClick={() => onDelete(note.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
