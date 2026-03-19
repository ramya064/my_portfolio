import { motion } from "framer-motion";

function InfoCard({ title, description, accent = "from-sky-500 to-cyan-400" }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className="rounded-[28px] border border-slate-200/80 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/75"
    >
      <div className={`mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r ${accent}`} />
      <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
    </motion.article>
  );
}

export default InfoCard;
