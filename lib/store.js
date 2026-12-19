// In-memory store for demo. Resets on server restart / serverless cold start.
// For production swap with MongoDB / Supabase / Vercel KV.
const g = globalThis;
if (!g.__subjects) g.__subjects = [];

export const store = {
  list: () => g.__subjects,
  add(data) {
    const item = { id: crypto.randomUUID(), createdAt: Date.now(), ...data };
    g.__subjects.push(item);
    return item;
  },
  update(id, data) {
    const i = g.__subjects.findIndex((s) => s.id === id);
    if (i === -1) return null;
    g.__subjects[i] = { ...g.__subjects[i], ...data };
    return g.__subjects[i];
  },
  remove(id) {
    const before = g.__subjects.length;
    g.__subjects = g.__subjects.filter((s) => s.id !== id);
    return g.__subjects.length < before;
  },
};

export function validate(b) {
  const errors = {};
  if (!b.name || b.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (!b.deadline) errors.deadline = "Deadline is required";
  if (!["Easy", "Medium", "Hard"].includes(b.difficulty)) errors.difficulty = "Pick a difficulty";
  return errors;
}
