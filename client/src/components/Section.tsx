import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  id?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export default function Section({
  title,
  subtitle,
  children,
  className = "",
  id,
  titleClassName = "text-gray-900",
  subtitleClassName = "text-terracotta",
}: SectionProps) {
  return (
    <motion.section 
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`py-14 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14 max-w-[1320px] mx-auto scroll-mt-24 sm:scroll-mt-28 ${className}`}
    >
      <div className="mb-10 sm:mb-12 md:mb-16">
        {subtitle && (
          <span className={`text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] font-bold mb-3 sm:mb-4 block break-words ${subtitleClassName}`}>
            {subtitle}
          </span>
        )}
        {title && (
          <h2
            className={`text-[clamp(1.9rem,6.6vw,4rem)] leading-[1.03] font-bold tracking-tight border-l-4 border-terracotta pl-4 sm:pl-6 break-words ${titleClassName}`}
          >
            {title}
          </h2>
        )}
      </div>
      <div>
        {children}
      </div>
    </motion.section>
  );
}
