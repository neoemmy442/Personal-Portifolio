import { User, Target, Compass } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: User,
      title: "Who I Am",
      desc: "A passionate technologist focused on combining system performance with clean UX designs.",
    },
    {
      icon: Compass,
      title: "My Interests",
      desc: "Deeply engaged in full-stack engineering, continuous integration pipelines, and cryptographic algorithms.",
    },
    {
      icon: Target,
      title: "Career Goals",
      desc: "Aimed at engineering highly scalability systems, contributing to open-source codebases, and mastering cloud deployments.",
    },
  ];

  return (
    <section id="About" className="py-20 bg-zinc-900/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-2">
          <h3 className="text-3xl font-bold tracking-tight text-white">About Me</h3>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            A quick glimpse into my technical core, baseline background, and long-term tech landscape tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md space-y-4">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="text-lg font-semibold text-white">{card.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}