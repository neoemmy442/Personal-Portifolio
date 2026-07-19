export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950/40 py-8 text-center px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <span>© {new Date().getFullYear()} Okettayot Normanson. All rights reserved.</span>
        <span>Designed & Built with React & Tailwind CSS</span>
      </div>
    </footer>
  );
}