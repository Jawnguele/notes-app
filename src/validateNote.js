// Returns an object of errors. An empty object means the note is valid.
export function validateNote(values) {
  const errors = {};
  const title = values.title.trim();
  if (!title) errors.title = "Give your note a title";
  else if (title.length < 3) errors.title = "Use at least 3 characters";
  if (!values.body.trim()) errors.body = "Write something in the note";
  return errors;
}
