import { motion, AnimatePresence } from 'framer-motion';
import { ReactNode } from 'react';

interface WrappedSlideProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  active: boolean;
}

export default function WrappedSlide({ title, subtitle, children, active }: WrappedSlideProps) {
  return (
    <AnimatePresence mode="wait">
      {active ? (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.35 }}
          className="mx-auto flex min-h-[70vh] max-w-4xl flex-col justify-center rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-8 shadow-2xl"
        >
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">GitHub Wrapped</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{title}</h2>
            {subtitle ? <p className="mt-2 text-slate-400">{subtitle}</p> : null}
          </div>
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
