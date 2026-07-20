import { Github, ExternalLink, Code } from "lucide-react";

export default function Projects() {
  const customProjects = [
    {
      title: "London College Nansana School Website",
      desc: "A comprehensive web application designed to provide an interactive and informative platform for the London College Nansana School, showcasing its academic programs, extracurricular activities, and community engagement initiatives.",
      tech: ["HTML","CSS", "JavaScript"],
      github: "https://github.com/neoemmy442/LCN-final",
      link: "",
      image: "src/assets/LCN.png"
    },
    {
      title: "PharmaCare",
      desc: "A full-stack web application that serves as a comprehensive platform for managing pharmaceutical products, facilitating seamless interactions between users and the pharmacy, and ensuring efficient inventory management and order processing.",
      tech: ["Typescript", "JavaScript", "Tailwind", "React", "Supabase"],
      github: "https://github.com/neoemmy442/",
      link: "",
      image: "src/assets/PharmaCare.png"
    },
    {
      title: "NamOutsourcing Company LTD",
      desc: "A dynamic web application that serves as a comprehensive platform for NamOutsourcing Company LTD, providing users with an interactive interface to explore the company's services, projects, and client testimonials, while also facilitating seamless communication and engagement.",
      tech: ["Typescript", "JavaScript", "TailwindCSS", "React", "Supabase"],
      github: "https://github.com/neoemmy442/",
      link: "",
      image: "src/assets/NamOutsourcing.png"
    }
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

        <div className="grid-cols-1 md:grid-cols-3 gap-12 space-y-4">
          {customProjects.map((proj, idx) => (
            <div key={idx} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md group hover:border-white/20 transition-all">
              <div className="space-y-4">
                <div className="w-full rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-600 group-hover:text-cyan-400 transition-colors">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover rounded-xl" />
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
                
                <div className="flex items-center gap-1.5 text-sm text-zinc-400 pt-1">
                  <a href={proj.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <Github className="h-4 w-4" /> Code
                  </a>
                  <a href={proj.link} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}