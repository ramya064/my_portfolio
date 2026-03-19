import { motion } from "framer-motion";

function SkillCard({ title, items }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="rounded-[28px] border border-slate-200/80 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/75"
    >
      <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <div className="mt-5 flex flex-wrap gap-3">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 dark:bg-white/5 dark:text-slate-200"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default SkillCard;
