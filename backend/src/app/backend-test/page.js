"use client";

import { useEffect, useState } from "react";

export default function BackendTest() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Error fetching from backend"));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-4">Backend Test Page</h1>
      <p className="text-lg text-blue-600">{message}</p>
    </main>
  );
}
