import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#080a12]/85 backdrop-blur-xl border-b border-white/10">
      <div className="container h-20 flex items-center justify-between">
        <a href="#home" className="text-3xl font-black tracking-tighter">
          NOVA<span className="text-blue-500">.</span>
        </a>

        <div className="hidden md:flex items-center gap-9">
          {links.map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 px-5 py-3 bg-blue-600 rounded-full text-sm font-semibold hover:bg-blue-500 transition"
        >
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#101522] border-t border-white/10 p-6 flex flex-col gap-6">
          {links.map(([name, link]) => (
            <a
              key={name}
              href={link}
              onClick={() => setOpen(false)}
              className="text-lg text-gray-300"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}