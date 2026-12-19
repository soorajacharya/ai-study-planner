"use client";
import { useState } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import PlanView from "@/components/PlanView";
import NoteSummarizer from "@/components/NoteSummarizer";
import { Spinner, ErrorBanner } from "@/components/Feedback";
import { useStudy } from "@/context/StudyContext";

export default function Planner() {
  const { subjects, plan, setPlan } = useStudy();
  const [hours, setHours] = useState(4);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/ai/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjects, hoursPerDay: hours }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPlan(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Generate weekly plan</h2>
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm">Hours per day:</label>
          <input
            type="number" min="1" max="12" value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-20 rounded-lg border px-3 py-1.5 text-sm"
          />
          <Button onClick={generate} disabled={loading || subjects.length === 0}>✨ Generate with AI</Button>
        </div>
        {subjects.length === 0 && <p className="mt-2 text-sm text-slate-500">Add subjects on the Subjects page first.</p>}
      </Card>

      <ErrorBanner message={error} />
      {loading && <Spinner label="AI is building your plan..." />}
      {plan && !loading && <PlanView plan={plan} />}
      <NoteSummarizer />
    </div>
  );
}
