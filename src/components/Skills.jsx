export default function Skills() {
  const categories = [
    { title: "Languages", skills: ["Python", "JavaScript", "SQL", "Java"] },
    { title: "Frontend Technologies", skills: ["React", "Tailwind CSS", "HTML", "CSS"] },
    { title: "Backend Technologies", skills: ["Node.js", "Express", "RESTful APIs"] },
    { title: "Tools & Platforms", skills: ["Git", "GitHub", "Vercel", "Vite"] },
  ];

  return (
    <section id="Skills" className="py-20 max-w-7xl mx-auto px-6 space-y-12">
      <div className="text-center space-y-2">
        <h3 className="text-3xl font-bold tracking-tight text-white">Technical Toolkit</h3>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto">
          The specific programming architectures, development platforms, and library toolkits I build solutions with.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, idx) => (
          <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md space-y-4">
            <h4 className="text-sm font-semibold text-zinc-400 tracking-wider uppercase border-b border-white/5 pb-2">
              {cat.title}
            </h4>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-2.5 py-1 text-xs font-medium rounded-lg bg-zinc-900 border border-white/10 text-zinc-300 hover:border-cyan-400/50 hover:text-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}