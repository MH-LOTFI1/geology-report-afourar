import { motion } from 'framer-motion';

interface AnnotatedImageProps {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}

export default function AnnotatedImage({ src, alt, caption, className = "" }: AnnotatedImageProps) {
  return (
    <div className={`my-8 sm:my-10 md:my-12 overflow-hidden max-w-full ${className}`}>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        whileHover={{ y: -4 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/3] sm:aspect-video bg-soft-beige rounded-sm overflow-hidden border border-terracotta/10 shadow-[0_10px_34px_-22px_rgba(16,24,40,0.45)]"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover md:grayscale hover:md:grayscale-0 transition-all duration-500"
        />
      </motion.div>
      <div className="mt-3 sm:mt-4 border-l border-terracotta/30 pl-3 sm:pl-4 py-2">
        <p className="text-xs sm:text-sm font-serif italic text-gray-600 leading-relaxed break-words">
          <span className="font-bold text-terracotta mr-2 not-italic">Figure:</span>
          {caption}
        </p>
      </div>
    </div>
  );
}
