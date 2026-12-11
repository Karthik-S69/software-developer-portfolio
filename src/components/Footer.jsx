
import { ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col
      md:flex-row items-center justify-between gap-5">

        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold">
            K<span className="text-purple-500">.</span>
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Software Developer | Full Stack Developer
          </p>
        </div>

        <p className="text-gray-500 text-sm flex items-center gap-1">
          © {new Date().getFullYear()} Karthik. Made with
          <Heart size={14} className="text-purple-400 mx-1" />
          and code.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-gray-400
          hover:text-purple-400 transition-colors text-sm"
        >
          Back to Top
          <ArrowUp size={16} />
        </a>

      </div>
    </footer>
  );
}
