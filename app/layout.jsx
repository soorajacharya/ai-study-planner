import "./globals.css";
import { StudyProvider } from "@/context/StudyContext";
import Navbar from "@/components/Navbar";

export const metadata = { title: "AI Study Planner", description: "Plan smarter with AI" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-800">
        <StudyProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </StudyProvider>
      </body>
    </html>
  );
}
