import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-20 pb-8">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-16 border-b border-white/10">
          <div>
            <a
              href="#home"
              className="text-5xl md:text-7xl font-black tracking-tighter"
            >
              NOVA<span className="text-blue-500">.</span>
            </a>

            <p className="text-gray-500 max-w-sm mt-6 leading-7">
              Creating thoughtful digital experiences
              through design and development.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="section-label">Explore</p>

            {[
              ["About", "#about"],
              ["Services", "#services"],
              ["Our Work", "#work"],
              ["Contact", "#contact"],
            ].map(([name, link]) => (
              <a
                key={name}
                href={link}
                className="text-gray-400 hover:text-blue-400 transition flex items-center gap-2"
              >
                {name} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4 pt-8 text-sm text-gray-500">
          <p>© 2026 NOVA Digital Studio. All rights reserved.</p>
          <a href="#home" className="hover:text-white transition">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}