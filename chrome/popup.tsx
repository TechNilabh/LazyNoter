"use client";
import React, { useState } from "react";

export default function PopupApp() {
  const [isRecording, setIsRecording] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Use a relative path for history page
  const historyUrl = "/history";

  const handleStart = () => {
    setIsRecording(true);
    setSummary(null);
    // TODO: Add logic to start recording (e.g., send message to background)
  };

  const handleStop = async () => {
    setIsRecording(false);
    setLoading(true);
    // TODO: Add logic to stop recording and get summary
    // Simulate summary for demo
    setTimeout(() => {
      setSummary(
        "This is a sample summary of your meeting. (Replace with real summary)"
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="p-4 w-80 font-sans">
      <h1 className="text-lg font-bold mb-3">🎙️ LazyNoter AI</h1>

      <div className="flex flex-col gap-2">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
          onClick={handleStart}
          disabled={isRecording}
        >
          Start Recording
        </button>
        <button
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-60"
          onClick={handleStop}
          disabled={!isRecording}
        >
          Stop & Summarize
        </button>
        <a
          href={historyUrl}
          className="text-sm underline text-blue-500 mt-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          View History
        </a>
      </div>

      {loading && (
        <div className="mt-4 text-sm text-gray-600">Summarizing...</div>
      )}

      {summary && (
        <div className="mt-4 p-2 bg-gray-100 rounded text-sm text-gray-800">
          <strong>Summary:</strong>
          <div>{summary}</div>
        </div>
      )}
    </div>
  );
}
