"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Subjects" },
  { href: "/planner", label: "AI Planner" },
];

export default function Navbar() {
  const path = usePathname();
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-3 sm:flex-row">
        <span className="text-lg font-bold text-indigo-600">📚 StudyPlanner AI</span>
        <ul className="flex gap-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`rounded-md px-3 py-1 text-sm font-medium ${
                  path === href ? "bg-indigo-100 text-indigo-700" : "text-slate-600 hover:text-indigo-600"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
