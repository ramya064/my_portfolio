import { motion } from "framer-motion";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-10 max-w-2xl text-center lg:mb-14"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-sky-500 dark:text-aqua">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </motion.div>
  );
}

export default SectionHeading;
