
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Wrench,
  Code2,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    subtitle: "Building user interfaces",
    icon: Monitor,
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    subtitle: "Application logic and APIs",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database Management",
    subtitle: "Data storage and management",
    icon: Database,
    skills: ["Microsoft SQL Server", "MySQL", "MongoDB"],
  },
  {
    title: "Tools & Technologies",
    subtitle: "Development workflow",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vite"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/10 bg-[#09090f] px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            My technical expertise
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Technical <span className="text-violet-500">Skills.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            Technologies and tools I use to develop web applications,
            work with databases and build practical software solutions.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group rounded-2xl border border-white/10 bg-[#11101a] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/20"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 transition group-hover:bg-violet-500 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {group.subtitle}
                </p>

                <div className="my-6 h-px bg-white/10" />

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300 transition hover:border-violet-500/40 hover:text-violet-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex items-center gap-3 rounded-2xl border border-violet-500/20 bg-violet-500/[0.05] p-6">
          <Code2 className="shrink-0 text-violet-400" size={25} />
          <p className="text-sm leading-7 text-gray-400">
            Always exploring new technologies and improving my
            development skills through hands-on projects.
          </p>
        </div>

      </div>
    </section>
  );
}
