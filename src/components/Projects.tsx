import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye, X, CheckCircle2, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ProjectMockup({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`relative h-56 sm:h-64 rounded-2xl bg-gradient-to-br ${project.accent} p-5 text-white overflow-hidden flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          
        </div>
        <span
          className={`text-[11px] font-bold px-3 py-1 rounded-full ${
            project.type === 'Live Project'
              ? 'bg-white text-[#5B21B6]'
              : 'bg-white/20 text-white border border-white/30'
          }`}
        >
          {project.type}
        </span>
      </div>

      <div className="rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 p-4">
        <p className="text-[11px] uppercase tracking-wider text-white/80 font-semibold mb-1">
          {project.category}
        </p>
        <p className="text-lg font-extrabold tracking-tight">{project.title}</p>
        <div className="mt-3 flex gap-2">
          <div className="h-2 w-20 rounded-full bg-white/50" />
          <div className="h-2 w-12 rounded-full bg-white/30" />
          <div className="h-2 w-16 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<'All' | 'Live Project' | 'Concept Demo'>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <section id="work" className="py-24 sm:py-28 bg-[#FAF9FF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED] mb-3">
              Featured Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#19152B]">
              Selected projects &{' '}
              <span className="gradient-text">conceptual demos.</span>
            </h2>
            <p className="mt-4 text-[#19152B]/70 text-base sm:text-lg">
              Live platforms are clearly distinguished from fictional concept demonstrations
              created to illustrate design direction and frontend craft.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-white border border-purple-100 shadow-sm self-start">
            {(['All', 'Live Project', 'Concept Demo'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  filter === tab
                    ? 'bg-purple-gradient text-white shadow-sm'
                    : 'text-[#19152B]/70 hover:text-[#7C3AED]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-3xl bg-white border border-purple-100 p-4 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <ProjectMockup project={project} />

              <div className="p-2 pt-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#5B21B6]">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#19152B]/60">
                    {project.type === 'Live Project' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                    )}
                    {project.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#19152B] mb-2">{project.title}</h3>
                <p className="text-sm text-[#19152B]/70 leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F3E8FF] text-[#5B21B6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-purple-50">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF9FF] hover:bg-[#F3E8FF] text-[#5B21B6] text-xs font-bold transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-gradient text-white text-xs font-bold hover:opacity-95 transition-opacity"
                    >
                      Live
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center justify-center p-2.5 rounded-xl border border-purple-200 text-[#19152B] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#19152B]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-purple-100"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="inline-block text-xs font-bold text-[#7C3AED] uppercase tracking-wider mb-1">
                    {selected.type} · {selected.category}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#19152B]">{selected.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-xl bg-[#FAF9FF] text-[#19152B] hover:bg-[#F3E8FF]"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ProjectMockup project={selected} />

              <p className="mt-5 text-sm sm:text-base text-[#19152B]/75 leading-relaxed">
                {selected.fullDescription}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {selected.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3E8FF] text-[#5B21B6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-7">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-purple-gradient text-white text-sm font-semibold"
                  >
                    Visit Live Site
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-purple-200 text-[#19152B] hover:border-[#7C3AED] hover:text-[#7C3AED] text-sm font-semibold"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
