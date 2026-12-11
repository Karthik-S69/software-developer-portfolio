
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
  ShoppingCart,
  Package,
  GitBranch,
  Wallet,
  ShieldCheck,
} from "lucide-react";

const features = [
  { icon: ShoppingCart, name: "POS Billing & Orders" },
  { icon: Package, name: "Inventory Management" },
  { icon: GitBranch, name: "Branch Management" },
  { icon: Wallet, name: "Finance & Accounts" },
  { icon: ShieldCheck, name: "Role-based Access" },
];

const technologies = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "Microsoft SQL Server",
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-[#0d0c14] px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            What I've built
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Featured <span className="text-violet-500">Projects.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            A collection of software projects where I apply my
            development skills to build practical applications
            and solve real-world problems.
          </p>
        </motion.div>

        {/* Main project */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#14121e]"
        >
          <div className="grid md:grid-cols-2">

            {/* Project visual */}
            <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-gradient-to-br from-violet-950 via-[#171329] to-[#09090f] p-8">

              <div className="absolute left-10 top-10 h-48 w-48 rounded-full bg-violet-600/20 blur-[90px]" />

              <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#0d0c14] p-5 shadow-2xl">

                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Restaurant Dashboard
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Management Overview
                    </p>
                  </div>

                  <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                    Dashboard
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    "POS Billing",
                    "Orders",
                    "Inventory",
                    "Finance",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <div className="mb-3 h-2 w-8 rounded bg-violet-500" />
                      <p className="text-xs text-gray-300">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="mb-4 text-xs text-gray-400">
                    Business Overview
                  </p>

                  <div className="flex h-20 items-end gap-2">
                    {[35, 55, 45, 75, 60, 90, 70, 100].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t bg-violet-500/70"
                          style={{ height: `${height}%` }}
                        />
                      )
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* Project details */}
            <div className="flex flex-col justify-center p-8 md:p-12">

              <span className="mb-5 w-fit rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                Main Project
              </span>

              <h3 className="text-2xl font-bold leading-snug md:text-3xl">
                Restaurant Billing & Management SaaS
              </h3>

              <p className="mt-5 leading-8 text-gray-400">
                A full-stack restaurant management application
                designed to simplify restaurant operations through
                billing, order processing, inventory tracking,
                branch management and financial management.
              </p>

              <h4 className="mt-7 text-sm font-semibold text-white">
                Key Features
              </h4>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.name}
                      className="flex items-center gap-2 text-xs text-gray-400"
                    >
                      <Icon
                        size={16}
                        className="shrink-0 text-violet-400"
                      />
                      {feature.name}
                    </div>
                  );
                })}
              </div>

              <h4 className="mt-7 text-sm font-semibold text-white">
                Technologies Used
              </h4>

              <div className="mt-3 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project links */}
              <div className="mt-9 flex flex-wrap gap-4">

                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-violet-600 px-6 py-3 text-sm font-medium transition hover:bg-violet-500"
                >
                  Live Demo
                  <ExternalLink size={15} className="ml-2 inline" />
                </a>

                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition hover:border-violet-400 hover:text-violet-300"
                >
                  Source Code
                  <Code2 size={16} className="ml-2 inline" />
                </a>

              </div>
            </div>
          </div>
        </motion.div>

        {/* Future projects */}
        <div className="mt-8 rounded-2xl border border-dashed border-white/15 p-8 text-center">
          <Code2 size={30} className="mx-auto text-violet-400" />

          <h3 className="mt-4 text-lg font-semibold">
            More Projects Coming Soon
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-gray-400">
            More applications and development projects will be
            added here as I continue building and exploring
            new technologies.
          </p>
        </div>

      </div>
    </section>
  );
}
