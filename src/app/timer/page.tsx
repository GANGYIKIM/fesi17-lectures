"use client";

import { useEffect, useState } from "react";

export default function TimePage() {
  const [x, setX] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setX((prev) => prev + 6), 16);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div
        className="h-16 w-16 rounded-2xl bg-alert"
        style={{ marginLeft: x }}
      />
    </div>
  );
}
