import { useEffect, useState } from "react";

// Returns the current time and refreshes it every `intervalMs`.
// Used for the countdown, and so photos disappear the moment they
// expire, even if someone leaves the page open.
export default function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}