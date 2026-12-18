import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LazyMotion } from 'motion/react';
import App from './App';
import './styles.css';

// The intro curtain is skippable: any click or key ends it at once.
const skipIntro = () => document.documentElement.classList.add('intro-seen');
addEventListener('pointerdown', skipIntro, { once: true });
addEventListener('keydown', skipIntro, { once: true });

// Motion's animation engine loads once the browser is idle, after first paint.
const loadFeatures = () =>
  new Promise<void>((r) => ('requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 2000 }) : setTimeout(r, 1200))).then(() =>
    import('./lib/motion-features').then((m) => m.default),
  );

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LazyMotion features={loadFeatures} strict>
      <App />
    </LazyMotion>
  </StrictMode>,
);
