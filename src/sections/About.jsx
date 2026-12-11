
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Lightbulb,
  Rocket,
} from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "Master of Computer Applications (MCA)",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Full-Stack Web Application Development",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Building practical solutions through technology",
  },
  {
    icon: Rocket,
    title: "Growth Mindset",
    description: "Continuously learning modern technologies",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#0d0c14] px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            About <span className="text-violet-500">Me.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid items-center gap-14 md:grid-cols-2">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold leading-relaxed md:text-3xl">
              Turning ideas into
              <span className="text-violet-400">
                {" "}practical digital solutions.
              </span>
            </h3>

            <p className="mt-7 text-base leading-8 text-gray-400">
              I am an MCA student passionate about software development
              and building modern web applications. I enjoy exploring
              technologies, understanding real-world problems and
              developing practical solutions through code.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-400">
              My development experience includes working with React.js,
              Node.js, Express.js and relational databases. I enjoy
              developing full-stack applications and continuously
              improving my technical and problem-solving abilities.
            </p>

            <div className="mt-8">
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                Aspiring Software Developer
              </span>
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-500/50"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <Icon size={25} />
                  </div>

                  <h4 className="text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
