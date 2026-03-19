import { motion } from "framer-motion";
import { HiArrowTopRightOnSquare, HiCodeBracket } from "react-icons/hi2";

function ProjectCard({ project, featured = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={`group relative overflow-hidden rounded-[28px] border ${
        featured
          ? "border-slate-200 bg-white/90 p-7 shadow-soft dark:border-white/10 dark:bg-slate-900/80"
          : "border-slate-200/80 bg-white/75 p-6 dark:border-white/10 dark:bg-slate-900/65"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-500 via-cyan-400 to-orange-400 opacity-70" />
      <div className="flex items-start justify-between gap-4">
        <div>
          {project.badge && (
            <span className="mb-4 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
              {project.badge}
            </span>
          )}
          <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            {project.title}
          </h3>
        </div>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.techStack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:text-slate-200"
          >
            {item}
          </span>
        ))}
      </div>

      <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
        {project.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-sky-500 to-orange-400" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 dark:border-white/10 dark:text-white"
        >
          <HiCodeBracket className="text-lg" />
          GitHub
        </a>
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
        >
          <HiArrowTopRightOnSquare className="text-lg" />
          Live Demo
        </a>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
