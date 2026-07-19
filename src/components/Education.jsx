import { GraduationCap, Calendar, Award } from "lucide-react";

export default function Education() {
  const eduHistory = [
    {
      institution: "Higher Education Institution",
      program: "Bachelor of Science in Computer Science",
      duration: "Ongoing",
      milestone: "Focusing on Full-Stack Systems, Web Development Architectures, and Cryptography.",
    },
  ];

  return (
    <section id="Education" className="py-20 max-w-7xl mx-auto px-6 space-y-12">
      <div className="text-center space-y-2">
        <h3 className="text-3xl font-bold tracking-tight text-white">Education</h3>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto">
          Academic foundation details and technical programming fields of study.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {eduHistory.map((item, idx) => (
          <div key={idx} className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md space-y-4 overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-cyan-400" />
                  {item.program}
                </h4>
                <p className="text-sm text-zinc-400">{item.institution}</p>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-lg">
                <Calendar className="h-3.5 w-3.5" />
                {item.duration}
              </span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed pl-7 flex items-start gap-2">
              <Award className="h-4 w-4 text-cyan-500/50 shrink-0 mt-0.5" />
              <span>{item.milestone}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}