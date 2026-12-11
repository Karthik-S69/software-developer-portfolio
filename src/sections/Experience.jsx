
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  MapPin,
  Code2,
} from "lucide-react";

const technologies = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "Microsoft SQL Server",
  "REST APIs",
];

const responsibilities = [
  "Developing a Restaurant Billing & Management SaaS application.",
  "Building frontend interfaces using React.js and JavaScript.",
  "Developing backend functionality and REST APIs using Node.js and Express.js.",
  "Working with Microsoft SQL Server for database management.",
  "Implementing restaurant operations such as billing, order management and administrative features.",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-purple-400 font-medium mb-3 tracking-widest uppercase">
            My Professional Journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience<span className="text-purple-500">.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mb-12">
            Practical experience in software development
            through internship and real-world project work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative border border-white/10
          bg-white/[0.03] rounded-2xl p-7 md:p-10
          hover:border-purple-500/40 transition-all duration-300"
        >

          {/* Internship Header */}
          <div className="flex flex-col md:flex-row
          md:items-start md:justify-between gap-5 mb-8">

            <div className="flex gap-4">
              <div className="w-14 h-14 rounded-xl
              bg-purple-500/10 flex items-center
              justify-center shrink-0">
                <BriefcaseBusiness
                  size={27}
                  className="text-purple-400"
                />
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-semibold">
                  Full Stack Developer Intern
                </h3>

                <p className="text-purple-400 mt-1 text-lg">
                  Creative Tech
                </p>

                <p className="text-gray-500 text-sm flex
                items-center gap-2 mt-2">
                  <MapPin size={15} />
                  Hosur, Tamil Nadu
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  July 27, 2026 – December 31, 2026
                </p>
              </div>
            </div>

            <span className="text-sm text-purple-300
            bg-purple-500/10 px-4 py-2 rounded-full w-fit">
              Ongoing
            </span>
          </div>

          {/* Project Details */}
          <div className="border-t border-white/10 pt-7">

            <h4 className="text-lg font-semibold mb-4
            flex items-center gap-2">
              <Code2 size={20} className="text-purple-400" />
              Project: Restaurant Billing & Management SaaS
            </h4>

            <p className="text-gray-400 leading-7 mb-6">
              Working on the development of a Restaurant
              Billing & Management SaaS application as part
              of my full stack development internship.
              The project focuses on simplifying restaurant
              operations through billing, order management,
              inventory and administrative features.
            </p>

            <h5 className="text-white font-medium mb-4">
              Key Responsibilities
            </h5>

            <ul className="space-y-3 mb-8">
              {responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-gray-400 leading-6"
                >
                  <span className="text-purple-400 mt-1">▹</span>
                  {item}
                </li>
              ))}
            </ul>

            <h5 className="text-white font-medium mb-4">
              Technologies Used
            </h5>

            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-sm text-gray-300
                  bg-white/5 border border-white/10
                  px-3 py-2 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
