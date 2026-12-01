import { motion, useReducedMotion } from 'motion/react';
import { ElementType } from 'react';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  gradient?: boolean;
  delay?: number;
}

export function TextReveal({
  text,
  as = 'h2',
  className = '',
  gradient = true,
  delay = 0,
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const Component: ElementType = as;

  const gradientClasses = gradient
    ? 'bg-gradient-to-r from-[#FFF9EE] via-[#E8C872] to-[#C89B3C] bg-clip-text text-transparent'
    : 'text-[#F5F2EC]';

  if (shouldReduceMotion) {
    return (
      <Component className={`${gradientClasses} ${className}`} style={{ textWrap: 'balance' }}>
        {text}
      </Component>
    );
  }

  return (
    <Component className={`${className}`} style={{ textWrap: 'balance' }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-[0.08em]">
            <motion.span
              className={`inline-block ${gradientClasses}`}
              initial={{ y: '105%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: delay + index * 0.065,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Component>
  );
}
