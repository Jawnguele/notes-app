import { useEffect, useState } from "react";
import { getWithRetry } from "../api.js";
import { getErrorMessage } from "../getErrorMessage.js";

export function useFetch(path, initial = null) {
  const [round, setRound] = useState(0);
  // Each request has a name. We are loading until the answer with that name is here.
  const request = `${path} #${round}`;
  const [result, setResult] = useState({ request: null, data: initial, error: "" });
  const loading = result.request !== request;

  useEffect(() => {
    const controller = new AbortController();
    const finish = (changes) => {
      if (controller.signal.aborted) return;
      setResult((old) => ({ ...old, error: "", ...changes, request }));
    };
    getWithRetry(path, { signal: controller.signal })
      .then((res) => finish({ data: res.data }))
      .catch((err) => finish({ error: getErrorMessage(err) }));
    return () => controller.abort();
  }, [path, request]);

  return {
    data: result.data,
    loading,
    error: loading ? "" : result.error,
    setData: (update) => setResult((old) => ({ ...old, data: update(old.data) })),
    retry: () => setRound((n) => n + 1),
  };
}
