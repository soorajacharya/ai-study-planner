"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";

const StudyContext = createContext(null);

async function request(url, options) {
  const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || Object.values(data.errors || {})[0] || "Request failed");
  return data;
}

export function StudyProvider({ children }) {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [plan, setPlan] = useState(null);

  const fetchSubjects = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setSubjects(await request("/api/subjects"));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSubjects(); }, [fetchSubjects]);

  const addSubject = async (data) => {
    const created = await request("/api/subjects", { method: "POST", body: JSON.stringify(data) });
    setSubjects((prev) => [...prev, created]);
  };
  const updateSubject = async (id, data) => {
    const updated = await request(`/api/subjects/${id}`, { method: "PUT", body: JSON.stringify(data) });
    setSubjects((prev) => prev.map((s) => (s.id === id ? updated : s)));
  };
  const deleteSubject = async (id) => {
    await request(`/api/subjects/${id}`, { method: "DELETE" });
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <StudyContext.Provider
      value={{ subjects, loading, error, plan, setPlan, fetchSubjects, addSubject, updateSubject, deleteSubject }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error("useStudy must be used inside StudyProvider");
  return ctx;
}
