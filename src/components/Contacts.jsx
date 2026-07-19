import { Mail, Phone, MapPin, Github, Linkedin} from "lucide-react";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message routing form initialized successfully!");
  };

  return (
    <section id="Contact" className="py-20 max-w-7xl mx-auto px-6 space-y-12">
      <div className="text-center space-y-2">
        <h3 className="text-3xl font-bold tracking-tight text-white">Get In Touch</h3>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto">
          Have an assignment problem statement, project scope, or open tech vacancy? Let's talk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
{/* Contact Info Channels */}
        <div className="space-y-6">
          <h4 className="text-xl font-semibold text-white">Contact Information</h4>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Feel free to drop a direct note or access my professional platform workspaces at any point.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-cyan-400">
                <Mail className="h-4 w-4" />
              </div>
              <span>neoemmy44@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-cyan-400">
                <Phone className="h-4 w-4" />
              </div>
              <span>+256 763 528 284</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-400">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-cyan-400">
                <MapPin className="h-4 w-4" />
              </div>
              <span>Kampala, Uganda</span>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-white/5 w-fit">
            <a href="https://github.com/neoemmy442" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-colors">
              <Github className="h-4 w-4" />
            </a>
            <a href="https://www.linkedin.com/in/normanson-okettayot-394098223" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-colors">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

{/* Contact Submission Form */}
        <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md space-y-4 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">Name</label>
              <input type="text" required className="w-full px-3 py-2 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">Email Address</label>
              <input type="email" required className="w-full px-3 py-2 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400">Message</label>
            <textarea required rows={4} className="w-full px-3 py-2 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none" />
          </div>
          <button type="submit" className="w-full py-2.5 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-sm font-medium rounded-xl text-white shadow-md transition-all active:scale-99">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}