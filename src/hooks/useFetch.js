import { useEffect, useState } from "react";
import { getWithRetry } from "../api.js";
import { getErrorMessage } from "../getErrorMessage.js";

export function useFetch(path, initial = null) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [round, setRound] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    getWithRetry(path, { signal: controller.signal })
      .then((res) => !controller.signal.aborted && setData(res.data))
      .catch((err) => !controller.signal.aborted && setError(getErrorMessage(err)))
      .finally(() => !controller.signal.aborted && setLoading(false));
    return () => controller.abort();
  }, [path, round]);

  return { data, setData, loading, error, retry: () => setRound((n) => n + 1) };
}
