import { useRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import * as m from 'motion/react-m';
import { useMotionValue, useSpring } from 'motion/react';
import { finePointer, reducedMotion } from '../../lib/hooks';

const MAX = 8; // px: the pull never exceeds this

/** A link that leans gently toward a fine pointer. Plain link on touch and under reduced motion. */
export function MagneticLink({ children, className = '', cursor, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; cursor?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const on = finePointer() && !reducedMotion();
  return (
    <m.a
      ref={ref}
      className={className}
      data-cursor={cursor}
      style={on ? { x, y } : undefined}
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 2 * MAX);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 2 * MAX);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      {...(rest as object)}
    >
      {children}
    </m.a>
  );
}
