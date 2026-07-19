import { Github, ExternalLink, Code } from "lucide-react";

export default function Projects() {
  const customProjects = [
    {
      title: "ClipFarm AI Platform",
      desc: "A fully integrated automated media clipping solution running scalable pipelines to generate hyper-targeted short-form assets with structured layout metrics.",
      tech: ["React", "Node.js", "Tailwind CSS", "Vite"],
      github: "https://github.com",
    },
    {
      title: "AES Crypto Engine",
      desc: "A programmatic implementation of advanced cryptographic systems designed to execute text-level character-mapped encryptions and functional algorithms securely.",
      tech: ["Python", "Cryptography", "Algorithms"],
      github: "https://github.com",
    },
    {
      title: "Travel Portal SEO Architecture",
      desc: "A comprehensive production-grade single-page engineering optimization project executing technical site audits, clean routes, and high performance asset rules.",
      tech: ["HTML5", "JavaScript", "SEO Engine"],
      github: "https://github.com",
    },
  ];

  return (
    <section id="Projects" className="py-20 bg-zinc-900/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-2">
          <h3 className="text-3xl font-bold tracking-tight text-white">Featured Projects</h3>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            A selection of personal and academic codebases exploring real-world engineering constraints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {customProjects.map((proj, idx) => (
            <div key={idx} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md group hover:border-white/20 transition-all">
              <div className="space-y-4">
                <div className="aspect-video w-full rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-600 group-hover:text-cyan-400 transition-colors">
                  <Code className="h-8 w-8" />
                </div>
                <h4 className="text-lg font-semibold text-white">{proj.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed line-clamp-4">{proj.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-white/5 text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-sm text-zinc-400 pt-1">
                  <a href={proj.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <Github className="h-4 w-4" /> Code
                  </a>
                  <button onClick={() => alert("Live environment mapping pipeline ongoing.")} className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                    <ExternalLink className="h-4 w-4" /> Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}