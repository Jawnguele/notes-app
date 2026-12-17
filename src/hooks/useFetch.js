import { useEffect, useState } from "react";
import { api } from "../api.js";

export function useFetch(path) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    api
      .get(path, { signal: controller.signal })
      .then((res) => setData(res.data))
      .catch(
        () =>
          !controller.signal.aborted &&
          setError("Could not load your notes. Is the server running?"),
      )
      .finally(() => !controller.signal.aborted && setLoading(false));
    return () => controller.abort();
  }, [path]);

  return { data, setData, loading, error };
}
