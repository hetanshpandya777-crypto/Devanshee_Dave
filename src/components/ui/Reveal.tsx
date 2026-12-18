import type { ReactNode } from 'react';
import * as m from 'motion/react-m';
import { reducedMotion } from '../../lib/hooks';

/** Fades and lifts its children once, when they scroll into view. Instant under reduced motion. */
export function Reveal({ children, delay = 0, className = '', as = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }) {
  const Tag = as === 'li' ? m.li : m.div;
  if (reducedMotion()) return as === 'li' ? <li className={className}>{children}</li> : <div className={className}>{children}</div>;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Tag>
  );
}
