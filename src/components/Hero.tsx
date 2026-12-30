
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowDown,
  Sparkles,
  Layout,
  Globe,
  Layers,
  Database,
  Code2,
  Smartphone,
} from 'lucide-react';

const technologies = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Supabase',
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden bg-gradient-to-b from-white via-[#FAF9FF] to-[#F3E8FF]/45"
    >
      <div className="absolute inset-0 soft-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#F3E8FF] blur-3xl opacity-80 pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[420px] h-[420px] rounded-full bg-indigo-100/70 blur-3xl opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-6 space-y-7">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3E8FF] border border-purple-200/80 text-[#5B21B6] text-xs font-semibold tracking-wide"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
            Independent Web Developer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-[#19152B] leading-[1.08]"
          >
            I Build Modern
            <br />
            <span className="gradient-text">
              Websites & Web Applications.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-base sm:text-lg text-[#19152B]/75 leading-relaxed max-w-xl"
          >
            I help businesses turn their ideas into professional digital
            experiences with responsive design, modern technology and
            reliable development built around their goals.
          </motion.p>

          {/* TECHNOLOGY BADGES */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full bg-white border border-purple-100 text-[#5B21B6] text-xs font-semibold shadow-sm"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTA BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-purple-gradient text-white font-semibold text-sm sm:text-base shadow-xl shadow-purple-500/25 hover:shadow-purple-600/40 hover:-translate-y-0.5 transition-all"
            >
              Let's Build Something
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#19152B] font-semibold text-sm sm:text-base border border-purple-200 hover:border-[#7C3AED] hover:text-[#7C3AED] shadow-sm transition-all"
            >
              Explore My Work
            </a>
          </motion.div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="lg:col-span-6 relative">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="relative mx-auto max-w-lg"
          >
            <div className="rounded-3xl bg-white border border-purple-100 shadow-soft p-5 sm:p-6">

              {/* WINDOW HEADER */}
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-purple-50">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
                </div>

                <span className="text-[11px] font-semibold text-[#5B21B6] bg-[#F3E8FF] px-3 py-1 rounded-full">
                  Development Preview
                </span>
              </div>

              {/* MAIN PREVIEW */}
              <div className="rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#5B21B6] to-[#6366F1] p-6 text-white mb-4">

                <div className="flex items-center gap-2 mb-4">
                  <Code2 className="w-4 h-4 text-purple-200" />
                  <p className="text-xs font-medium text-purple-100">
                    Modern Web Development
                  </p>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-3">
                  Digital products built for real-world needs.
                </h3>

                <p className="text-sm text-purple-100 leading-relaxed mb-5">
                  Thoughtful interfaces. Responsive experiences.
                  Reliable functionality.
                </p>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="h-14 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                    <Layout className="w-5 h-5 text-white" />
                  </div>
                  <div className="h-14 rounded-xl bg-white/20 border border-white/25 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="h-14 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                    <Database className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* FEATURE CARDS */}
              <div className="grid grid-cols-2 gap-3">

                <div className="p-3.5 rounded-2xl bg-[#FAF9FF] border border-purple-100">
                  <div className="w-8 h-8 rounded-lg bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center mb-2">
                    <Smartphone className="w-4 h-4" />
                  </div>

                  <p className="text-xs font-bold text-[#19152B]">
                    Responsive Design
                  </p>

                  <p className="text-[11px] text-[#19152B]/60 mt-0.5">
                    Across all screen sizes
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF9FF] border border-purple-100">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#6366F1] flex items-center justify-center mb-2">
                    <Globe className="w-4 h-4" />
                  </div>

                  <p className="text-xs font-bold text-[#19152B]">
                    Full-Stack Solutions
                  </p>

                  <p className="text-[11px] text-[#19152B]/60 mt-0.5">
                    Frontend & Backend
                  </p>
                </div>

              </div>
            </div>

            {/* FLOATING BADGE */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="hidden sm:flex items-center gap-3 absolute -left-8 top-14 bg-white border border-purple-100 shadow-card rounded-2xl px-4 py-3"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </div>

              <div>
                <p className="text-xs font-bold text-[#19152B]">
                  Built With Purpose
                </p>
                <p className="text-[11px] text-[#5B21B6]">
                  Design meets functionality
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="mt-14 flex justify-center">
        <a
          href="#services"
          aria-label="Scroll to services"
          className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-[#5B21B6]/70 hover:text-[#7C3AED] transition-colors"
        >
          <span>Discover What I Build</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
