"use client";
import { useState } from "react";
import Card from "@/components/Card";
import SubjectForm from "@/components/SubjectForm";
import SubjectCard from "@/components/SubjectCard";
import { Spinner, ErrorBanner } from "@/components/Feedback";
import { useStudy } from "@/context/StudyContext";

export default function Dashboard() {
  const { subjects, loading, error, fetchSubjects, addSubject } = useStudy();
  const [filter, setFilter] = useState("All");

  const visible = (filter === "All" ? subjects : subjects.filter((s) => s.difficulty === filter)).sort(
    (a, b) => new Date(a.deadline) - new Date(b.deadline)
  );

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Add a subject</h2>
        <SubjectForm onSubmit={addSubject} />
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your subjects ({visible.length})</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border px-3 py-1.5 text-sm">
          {["All", "Easy", "Medium", "Hard"].map((f) => <option key={f}>{f}</option>)}
        </select>
      </div>

      <ErrorBanner message={error} onRetry={fetchSubjects} />
      {loading ? (
        <Spinner />
      ) : visible.length === 0 ? (
        <p className="py-8 text-center text-slate-500">No subjects yet. Add one above 👆</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => <SubjectCard key={s.id} subject={s} />)}
        </div>
      )}
    </div>
  );
}
