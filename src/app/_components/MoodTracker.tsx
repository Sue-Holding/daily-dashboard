"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

type MoodOption = "happy" | "neutral" | "sad" | "tired";

export default function MoodTracker() {
  const { data: session } = useSession();
  const [selectedMood, setSelectedMood] = useState<MoodOption | "">("");
  const [history, setHistory] = useState<{ mood: string; createdAt: string }[]>([]);

  useEffect(() => {
    if (session) {
      fetch(`/api/moods`)
        .then((res) => res.json())
        .then((data) => setHistory(data));
    }
  }, [session]);

  const submitMood = async () => {
    if (!selectedMood) return;

    const res = await fetch("/api/moods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood: selectedMood }),
    });

    const newMood = await res.json();
    setHistory([newMood, ...history]);
    setSelectedMood("");
  };

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">Mood Tracker</h2>
      <div className="flex gap-2 mb-2">
        {["happy", "neutral", "sad", "tired"].map((m) => (
          <button
            key={m}
            className={`px-3 py-1 rounded ${
              selectedMood === m ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setSelectedMood(m as MoodOption)}
          >
            {m}
          </button>
        ))}
      </div>
      <button
        onClick={submitMood}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Save Mood
      </button>

      <h3 className="mt-4 font-semibold">History</h3>
      <ul>
        {history.map((h, i) => (
          <li key={i}>
            {new Date(h.createdAt).toLocaleDateString()}: {h.mood}
          </li>
        ))}
      </ul>
    </div>
  );
}
