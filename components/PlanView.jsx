import Card from "./Card";

export default function PlanView({ plan }) {
  return (
    <div className="space-y-4">
      {plan.advice && (
        <p className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-800">💡 {plan.advice}</p>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {plan.days?.map((d, i) => (
          <Card key={i}>
            <h3 className="mb-2 font-semibold text-indigo-600">{d.day}</h3>
            <ul className="space-y-2 text-sm">
              {d.sessions?.map((s, j) => (
                <li key={j} className="rounded-md bg-slate-50 p-2">
                  <p className="font-medium">{s.subject} <span className="text-slate-500">• {s.hours}h</span></p>
                  <p>{s.topic}</p>
                  {s.tip && <p className="text-xs text-slate-500">{s.tip}</p>}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
