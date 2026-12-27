import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  accent?: 'cyan' | 'emergency';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  accent = 'cyan',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const dotColor = accent === 'emergency' ? 'bg-[#FF3B4D]' : 'bg-[#00D4FF]';
  const textColor = accent === 'emergency' ? 'text-[#FF6B79]' : 'text-[#00D4FF]';
  const borderColor = accent === 'emergency' ? 'border-[#FF3B4D]/25 bg-[#FF3B4D]/8' : 'border-[#00D4FF]/25 bg-[#00D4FF]/8';

  return (
    <Reveal className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${borderColor} ${textColor}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
        {eyebrow}
      </div>
      <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-300/90 sm:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
