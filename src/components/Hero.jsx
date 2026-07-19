import { Download, Mail } from "lucide-react";

export default function Hero() {
  const handleDownloadCV = () => {
    window.open("/Okettayot_Normanson_CV.pdf", "_blank");
  };

  return (
    <section 
      id="Home" 
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
    >
      <div className="space-y-6">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Hi, I'm <br />
          <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-blue-500 bg-clip-text text-transparent">
            Okettayot Normanson Emmy
          </span>
        </h1>
        
        <h2 className="text-xl sm:text-2xl font-semibold text-zinc-300">
          Computer Science Student & Software Developer
        </h2>

        <p className="text-zinc-400 max-w-lg leading-relaxed text-sm sm:text-base">
          I design scalable full-stack web applications, optimize web rendering architectures, and implement secure programmatic encryption algorithms. 
        </p>
        
        
        <div className="flex flex-wrap gap-4 pt-4">
          <a
            href="#Contact"
            className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-sm font-semibold rounded-xl transition-all shadow-md shadow-cyan-500/10 hover:shadow-cyan-500/20 active:scale-98 text-white"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
          
          <button
            onClick={handleDownloadCV}
            className="flex items-center gap-2 px-6 py-3 border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-semibold rounded-xl transition-all text-white active:scale-98 cursor-pointer"
          >
            <Download className="h-4 w-4 text-zinc-400" />
            Download CV
          </button>
        </div>
      </div>

      <div className="flex justify-center lg:justify-end">
        <div className="relative group w-72 h-72 sm:w-85 sm:h-85 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-4 flex items-center justify-center shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-tr from-cyan-500/10 via-transparent to-blue-600/10 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
          <img src="https://eommzheeunccsewvsjuk.supabase.co/storage/v1/object/public/PharmaCare/personal%20(1).jpeg" alt="Profile Image" className="h-full w-full object-cover rounded-2xl" />
        </div>
      </div>
    </section>
  );
}