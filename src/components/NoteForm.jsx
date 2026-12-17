import { useState } from "react";
import Field from "./Field.jsx";
import { validateNote } from "../validateNote.js";

const EMPTY = { title: "", body: "", pinned: false, category: "personal" };

export default function NoteForm({ initial = EMPTY, submitLabel = "Add note", onSubmit }) {
  const [values, setValues] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, type, checked, value } = event.target;
    setValues((old) => ({ ...old, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateNote(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({ ...values, title: values.title.trim(), body: values.body.trim() });
    setValues(EMPTY);
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <Field label="Title" name="title" value={values.title} onChange={handleChange} error={errors.title} />
      <Field as="textarea" rows="3" label="Body" name="body" value={values.body} onChange={handleChange} error={errors.body} />
      <Field as="select" label="Category" name="category" value={values.category} onChange={handleChange}>
        <option value="personal">Personal</option>
        <option value="study">Study</option>
        <option value="work">Work</option>
      </Field>
      <div className="row">
        <label>
          <input type="checkbox" name="pinned" checked={values.pinned} onChange={handleChange} /> Pin this note
        </label>
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
