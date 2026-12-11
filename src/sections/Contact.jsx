
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-purple-400 font-medium mb-3 tracking-widest uppercase">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Contact Me<span className="text-purple-500">.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl leading-8">
            I'm interested in software development opportunities,
            full stack projects and collaborating with people
            who build meaningful products. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">

          {/* Contact Message */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/[0.03] border border-white/10
            rounded-2xl p-8"
          >
            <MessageCircle
              size={35}
              className="text-purple-400 mb-6"
            />

            <h3 className="text-2xl font-semibold mb-4">
              Let's Work Together
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              Have an opportunity, project idea or just want
              to connect? I'd be happy to hear from you.
            </p>

            <a
              href="mailto:karthisk469@gmail.com"
              className="inline-flex items-center gap-2 bg-purple-600
              hover:bg-purple-700 px-6 py-3 rounded-xl
              font-medium transition-all"
            >
              Send Me an Email
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/[0.03] border border-white/10
            rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold mb-8">
              Contact Information
            </h3>

            <div className="space-y-7">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10
                flex items-center justify-center">
                  <Mail className="text-purple-400" />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <a
                    href="mailto:karthisk469@gmail.com"
                    className="text-gray-200 hover:text-purple-400"
                  >
                    karthisk469@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10
                flex items-center justify-center">
                  <MapPin className="text-purple-400" />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="text-gray-200">
                    Krishnagiri, Tamil Nadu, India
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
