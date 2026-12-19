import Link from "next/link";

export default function Home() {
  return (
    <section className="py-12 text-center">
      <h1 className="text-4xl font-extrabold">Stop guessing. <span className="text-indigo-600">Study smarter.</span></h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-600">
        Add your subjects and deadlines, and let AI build a balanced weekly plan and summarize your notes.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/dashboard" className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white hover:bg-indigo-700">Add subjects</Link>
        <Link href="/planner" className="rounded-lg bg-slate-200 px-5 py-2.5 font-medium hover:bg-slate-300">Open AI planner</Link>
      </div>
    </section>
  );
}
