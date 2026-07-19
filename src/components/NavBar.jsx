import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ["Home", "About", "Skills", "Projects", "Education", "Experience", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#Home" className="flex items-center gap-2 font-bold tracking-wider text-lg text-white group">
          {/* <Code2 className="h-5 w-5 text-cyan-400 group-hover:rotate-12 transition-transform" /> */}
          <span>My Portfolio</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Mobile Menu Trigger */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-zinc-400 hover:text-white">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Panel */}
      {isOpen && (
        <div className="md:hidden border-b border-white/10 bg-zinc-950 px-6 py-4 space-y-3 flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-zinc-400 hover:text-white py-1.5 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}