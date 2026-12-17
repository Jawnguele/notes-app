export default function LoadError({ message, onRetry }) {
  return (
    <div className="card" role="alert">
      <p className="error">{message}</p>
      <button onClick={onRetry}>Try again</button>
    </div>
  );
}
