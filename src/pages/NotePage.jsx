import { useParams } from "react-router-dom";

export default function NotePage({ notes }) {
  const { id } = useParams();
  const note = notes.find((n) => String(n.id) === id);
  if (!note) return <p>That note does not exist.</p>;
  return (
    <article className="card">
      <h2>{note.title}</h2>
      <p>{note.body}</p>
    </article>
  );
}
