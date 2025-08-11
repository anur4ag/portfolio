"use client";

import { motion, AnimatePresence } from "framer-motion";

type Props = {
  lines: string[];
};

export function TerminalOutput({ lines }: Props) {
  return (
    <div className="space-y-2">
      <AnimatePresence initial={false}>
        {lines.map((line, idx) => (
          <motion.pre
            key={`${idx}-${line}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="whitespace-pre-wrap text-sm text-[--muted]"
          >
            {line}
          </motion.pre>
        ))}
      </AnimatePresence>
    </div>
  );
}
