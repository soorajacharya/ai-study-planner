"use client";
import { useState } from "react";
import Button from "./Button";

const empty = { name: "", deadline: "", difficulty: "Medium", notes: "" };

export default function SubjectForm({ initial = empty, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (form.name.trim().length < 2) err.name = "Name must be at least 2 characters";
    if (!form.deadline) err.deadline = "Pick a deadline";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      setSaving(true);
      await onSubmit(form);
      if (!onCancel) setForm(empty);
    } catch (e2) {
      setErrors({ form: e2.message });
    } finally {
      setSaving(false);
    }
  };

  const input = "w-full rounded-lg border px-3 py-2 text-sm focus:outline-indigo-500";

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
      <div>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Subject (e.g. DBMS)" className={input} />
        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
      </div>
      <div>
        <input type="date" name="deadline" value={form.deadline} onChange={handleChange} className={input} />
        {errors.deadline && <p className="mt-1 text-xs text-red-600">{errors.deadline}</p>}
      </div>
      <select name="difficulty" value={form.difficulty} onChange={handleChange} className={input}>
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>
      <input name="notes" value={form.notes} onChange={handleChange} placeholder="Topics / notes (optional)" className={input} />
      {errors.form && <p className="text-sm text-red-600 sm:col-span-2">{errors.form}</p>}
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : initial.id ? "Update" : "Add subject"}</Button>
        {onCancel && <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
