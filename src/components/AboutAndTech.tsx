import { motion } from 'framer-motion';
import { TECHNOLOGIES } from '../data/portfolioData';

export function AboutAndTech() {
  return (
    <section id="about" className="py-24 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-5"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
            About
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#19152B] leading-tight">
            Turning Ideas Into{' '}
            <span className="gradient-text">Digital Experiences.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#19152B]/75 leading-relaxed">
            I partner with ambitious businesses, founders, and creators to craft websites
            that feel effortless to use and memorable to explore. Every layout balances
            clean visual direction with thoughtful usability and maintainable frontend code.
          </p>
          <p className="text-base text-[#19152B]/70 leading-relaxed">
            From structuring content and refining responsive interactions to shipping fast,
            accessible interfaces, the focus stays on delivering practical digital solutions
            that reflect the quality of your brand.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-[#FAF9FF] border border-purple-100"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#5B21B6] mb-3">
            Technology & Capabilities
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#19152B] mb-6">
            Core tools used to build modern, responsive web experiences.
          </h3>

          <div className="flex flex-wrap gap-2.5">
            {TECHNOLOGIES.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2.5 rounded-2xl bg-white border border-purple-100 text-sm font-semibold text-[#19152B] shadow-sm hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
