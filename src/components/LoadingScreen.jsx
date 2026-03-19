import { motion } from "framer-motion";

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-mesh-light dark:bg-mesh-dark"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-200 border-t-sky-500 dark:border-white/15 dark:border-t-aqua" />
        <p className="text-sm uppercase tracking-[0.4em] text-slate-600 dark:text-slate-300">Loading Portfolio</p>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;
