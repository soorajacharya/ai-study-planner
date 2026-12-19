"use client";
import { useState } from "react";
import Card from "./Card";
import Button from "./Button";
import SubjectForm from "./SubjectForm";
import { useStudy } from "@/context/StudyContext";
import { daysLeft } from "@/lib/utils";

const badge = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700",
};

export default function SubjectCard({ subject }) {
  const { updateSubject, deleteSubject } = useStudy();
  const [editing, setEditing] = useState(false);
  const left = daysLeft(subject.deadline);

  if (editing) {
    return (
      <Card>
        <SubjectForm
          initial={subject}
          onCancel={() => setEditing(false)}
          onSubmit={async (data) => { await updateSubject(subject.id, data); setEditing(false); }}
        />
      </Card>
    );
  }

  return (
    <Card className="flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <h3 className="font-semibold">{subject.name}</h3>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${badge[subject.difficulty]}`}>
          {subject.difficulty}
        </span>
      </div>
      <p className="text-sm text-slate-500">
        Due {subject.deadline} •{" "}
        {left < 0 ? <span className="text-red-600">overdue</span> : `${left} day${left === 1 ? "" : "s"} left`}
      </p>
      {subject.notes && <p className="text-sm">{subject.notes}</p>}
      <div className="mt-auto flex gap-2 pt-2">
        <Button variant="secondary" onClick={() => setEditing(true)}>Edit</Button>
        <Button variant="danger" onClick={() => deleteSubject(subject.id)}>Delete</Button>
      </div>
    </Card>
  );
}
