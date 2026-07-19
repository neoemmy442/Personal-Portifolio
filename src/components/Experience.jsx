import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export default function Experience() {
  const workHistory = [
    {
      role: "IT Technician Intern",
      company: "Avents Tour Safaris Kampala",
      duration: "June 2026",
      tasks: [
        "Managed core functional configurations and technical integrity layouts of corporate platform spaces.",
        "Conducted robust technical site architecture audits analyzing code optimization strategies.",
        "Compiled verified internship performance tracking details directly reporting core system status updates to management.",
      ],
    },
  ];

  return (
    <section id="Experience" className="py-20 bg-zinc-900/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-2">
          <h3 className="text-3xl font-bold tracking-tight text-white">Experience</h3>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Practical applications of technical skills in real business environments.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {workHistory.map((item, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-cyan-400" />
                    {item.role}
                  </h4>
                  <p className="text-sm text-zinc-400">{item.company}</p>
                </div>
                <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-lg">
                  <Calendar className="h-3.5 w-3.5" />
                  {item.duration}
                </span>
              </div>

              <ul className="space-y-2.5 pl-6 pt-2">
                {item.tasks.map((task, tIdx) => (
                  <li key={tIdx} className="text-sm text-zinc-400 flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-cyan-500/40 shrink-0 mt-0.5" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}