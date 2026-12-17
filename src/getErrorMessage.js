// Turns any request error into one plain sentence.
export function getErrorMessage(err) {
  if (err.code === "ECONNABORTED") return "The server is taking too long. It may be waking up.";
  if (!err.response) return "We could not reach the server. Check your connection and try again.";
  const { status, data } = err.response;
  if (status === 404) return "We could not find that.";
  if (data?.error) return data.error;
  return "Something went wrong. Please try again.";
}
