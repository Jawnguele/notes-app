// Shows nothing when there is no message. role="alert" makes screen readers say it.
export default function ErrorText({ message }) {
  if (!message) return null;
  return (
    <p className="error" role="alert">
      {message}
    </p>
  );
}
