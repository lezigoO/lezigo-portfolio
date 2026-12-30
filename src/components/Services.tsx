
import { motion } from 'framer-motion';
import {
  Building2,
  UserSquare2,
  LayoutTemplate,
  ShoppingBag,
  Smartphone,
  RefreshCw,
  Code2,
  Wrench,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import { SERVICES, type ServiceItem } from '../data/portfolioData';

const ICON_MAP: Record<ServiceItem['icon'], typeof Building2> = {
  Building2,
  UserSquare2,
  LayoutTemplate,
  ShoppingBag,
  Smartphone,
  RefreshCw,
  Code2,
  Wrench,
};

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FCFAFF] py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#7C3AED]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7C3AED]">
              What I Can Do
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#19152B] sm:text-4xl lg:text-5xl">
            Services designed to
            <span className="gradient-text"> move your business forward.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#625C73] sm:text-lg">
            From a powerful online presence to complete web applications,
            I build digital solutions that combine thoughtful design,
            modern technology and real-world functionality.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -8 }}
                className="group relative flex min-h-[265px] flex-col overflow-hidden rounded-[26px] border border-purple-100 bg-white p-6 shadow-[0_5px_25px_rgba(124,58,237,0.04)] transition-all duration-300 hover:border-purple-300 hover:shadow-[0_18px_45px_rgba(124,58,237,0.12)] sm:p-7"
              >
                {/* Card background accent */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-purple-50 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3E8FF] text-[#7C3AED] transition-all duration-300 group-hover:bg-[#7C3AED] group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-300/40">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-bold tracking-wider text-purple-200 transition-colors group-hover:text-[#7C3AED]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="relative z-10 mt-7 flex-1">
                  <h3 className="mb-3 text-lg font-bold leading-snug text-[#19152B] transition-colors group-hover:text-[#7C3AED]">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#716B80]">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-5 flex items-center justify-between border-t border-purple-50 pt-4">
                  <span className="text-xs font-semibold tracking-wide text-[#948DA5] transition-colors group-hover:text-[#7C3AED]">
                    Explore Service
                  </span>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F3FF] text-[#7C3AED] transition-all duration-300 group-hover:bg-[#7C3AED] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-[#716B80]">
            Have a project in mind?{' '}
            <a
              href="#contact"
              className="font-bold text-[#7C3AED] underline decoration-purple-300 underline-offset-4 transition-colors hover:text-[#5B21B6]"
            >
              Let's discuss your project.
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
