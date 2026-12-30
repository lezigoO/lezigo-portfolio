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
    <section id="services" className="py-24 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED] mb-3">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#19152B]">
            Digital solutions built for{' '}
            <span className="gradient-text">modern brands.</span>
          </h2>
          <p className="mt-4 text-[#19152B]/70 text-base sm:text-lg">
            Focused web design and development services tailored to strengthen your online
            presence and elevate user experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group p-6 rounded-3xl bg-[#FAF9FF] border border-purple-100 hover:border-[#7C3AED]/40 hover:bg-white hover:shadow-soft transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center mb-5 group-hover:bg-purple-gradient group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#19152B] mb-2.5 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-[#19152B]/70 leading-relaxed">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
