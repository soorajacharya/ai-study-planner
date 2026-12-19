"use client";
import { useState } from "react";
import Card from "./Card";
import Button from "./Button";
import { Spinner, ErrorBanner } from "./Feedback";

export default function NoteSummarizer() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const summarize = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/ai/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSummary(data.summary);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="mb-3 text-lg font-semibold">Summarize my notes</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        placeholder="Paste your notes here..."
        className="w-full rounded-lg border p-3 text-sm focus:outline-indigo-500"
      />
      <Button onClick={summarize} disabled={loading} className="mt-3">Summarize</Button>
      <div className="mt-3 space-y-3">
        <ErrorBanner message={error} />
        {loading && <Spinner label="Summarizing..." />}
        {summary && <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm">{summary}</pre>}
      </div>
    </Card>
  );
}
