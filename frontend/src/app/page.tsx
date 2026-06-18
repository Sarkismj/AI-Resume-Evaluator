"use client";

import { useState } from "react";

export default function Home() {
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    setLoading(true);

    // fake AI response for now
    setTimeout(() => {
      setResult(
        "🧠 AI Resume Generated:\n\n- Strong Python skills\n- Add Docker experience\n- Improve AWS section\n- Match score: 78%"
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6 text-gray-900">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8 space-y-6">

        <h1 className="text-3xl font-bold text-center">
          AI Resume Builder
        </h1>

        <textarea
          rows={6}
          className="w-full border rounded-lg p-2"
          placeholder="Paste job description here..."
          value={job}
          onChange={(e) => setJob(e.target.value)}
        />

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
        >
          {loading ? "Generating..." : "Generate AI Resume"}
        </button>

        {result && (
          <pre className="bg-gray-100 p-4 rounded-lg whitespace-pre-wrap">
            {result}
          </pre>
        )}

      </div>
    </main>
  );
}