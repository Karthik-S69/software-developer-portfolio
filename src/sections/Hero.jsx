import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 pt-28 pb-16"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-14 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-purple-400 font-medium mb-5 tracking-widest uppercase">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Karthik S<span className="text-purple-500">.</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mt-5 text-gray-200">
            Software Developer
          </h2>

          <h3 className="text-xl md:text-2xl text-purple-400 mt-2">
            Full Stack Developer
          </h3>

          <p className="text-gray-400 text-base md:text-lg leading-8 mt-7 max-w-xl">
            I build modern web applications and practical software solutions
            using frontend and backend technologies. I enjoy developing
            responsive user interfaces, building APIs and working with
            databases.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-purple-600
              hover:bg-purple-700 px-6 py-3 rounded-xl font-medium
              transition-all"
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border
              border-white/20 hover:border-purple-400 px-6 py-3
              rounded-xl font-medium transition-all"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-9 text-gray-400">
            <a
              href="https://github.com/Karthik-S69"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/karthik-s-948428404/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:karthisk469@gmail.com"
              className="hover:text-purple-400 transition-colors"
            >
              Email ↗
            </a>
          </div>
        </motion.div>

        {/* Right Side - Profile Photo */}

        {/* Right Side - Circular Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-center"
        >
          <div className="relative">
            {/* Purple Glow */}
            <div
              className="absolute inset-0 bg-purple-600/25
    blur-3xl rounded-full scale-90"
            />

            {/* Circular Photo */}
            <div
              className="relative w-56 h-56 md:w-72 md:h-72
    rounded-full overflow-hidden border-4
    border-purple-500/50 shadow-2xl
    shadow-purple-900/30"
            >
              <img
                src="/images/profile.webp"
                alt="Karthik S - Software Developer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Small Label */}
            <div
              className="absolute -bottom-4 left-1/2
    -translate-x-1/2 whitespace-nowrap
    bg-[#171421] border border-purple-500/30
    rounded-full px-4 py-2 shadow-xl"
            >
              <p className="text-white font-medium text-xs">
                Full Stack Developer
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2
        -translate-x-1/2 text-gray-500
        hover:text-purple-400 transition-colors"
        aria-label="Scroll to About"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
