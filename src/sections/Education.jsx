
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Adhiyamaan College of Engineering",
    location: "Hosur, Tamil Nadu",
    period: "Currently Pursuing",
    icon: GraduationCap,
    description:
      "Pursuing postgraduate studies in computer applications, with an interest in software development, databases and modern technologies.",
    status: "Postgraduate",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "MGR College",
    location: "Hosur, Tamil Nadu",
    period: "2022 – 2025",
    icon: GraduationCap,
    description:
      "Completed undergraduate studies in computer applications, building a foundation in programming, databases and computer science.",
    status: "Completed",
  },
];

export default function Education() {
  return (
    <section
      id="education"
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
            My academic journey
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Education<span className="text-violet-500">.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            My academic background and the knowledge I'm building
            to grow as a software developer.
          </p>
        </motion.div>

        <div className="relative mt-14 max-w-4xl">

          <div className="absolute bottom-8 left-7 top-8 w-px bg-violet-500/30" />

          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative mb-8 pl-20"
              >
                <div className="absolute left-0 top-1 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                  <Icon size={27} />
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#14121e] p-7 transition hover:border-violet-500/40">

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                      {item.status}
                    </span>

                    <span className="text-sm text-gray-500">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white md:text-2xl">
                    {item.degree}
                  </h3>

                  <p className="mt-3 font-medium text-violet-400">
                    {item.institution}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    {item.location}
                  </p>

                  <p className="mt-5 leading-7 text-gray-400">
                    {item.description}
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <BookOpen className="text-violet-400" size={25} />
            <div>
              <h4 className="font-semibold">Continuous Learning</h4>
              <p className="mt-1 text-sm text-gray-500">
                Improving technical knowledge
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <Award className="text-violet-400" size={25} />
            <div>
              <h4 className="font-semibold">Practical Development</h4>
              <p className="mt-1 text-sm text-gray-500">
                Applying knowledge through projects
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
