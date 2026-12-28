import { useState, useEffect } from "react";

export function useApi<T>(url: string, intervalMs = 3000) {
  const [data, setData] = useState<T | null>(null)
  useEffect(() => {
    const load = async () => {
      const response = await fetch(url);

      if (!response.ok) return;

      const apiData: T = await response.json();
      setData(apiData);
    }
    load()
    const interval = setInterval(() => load(),intervalMs);
    return () => clearInterval(interval);
  }, [url,intervalMs]);
  return data
}
