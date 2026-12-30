import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';

export function Process() {
  return (
    <section
      id="process"
      className="py-24 sm:py-28 bg-gradient-to-b from-[#FAF9FF] to-[#F3E8FF]/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED] mb-3">
            Work Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#19152B]">
            A clear workflow from{' '}
            <span className="gradient-text">idea to launch.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="p-7 rounded-3xl bg-white border border-purple-100 shadow-card hover:shadow-soft transition-all"
            >
              <span className="inline-block text-sm font-extrabold text-[#7C3AED] bg-[#F3E8FF] px-3.5 py-1.5 rounded-full mb-5">
                {step.number}
              </span>
              <h3 className="text-xl font-bold text-[#19152B] mb-2">{step.title}</h3>
              <p className="text-sm sm:text-base text-[#19152B]/70 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
