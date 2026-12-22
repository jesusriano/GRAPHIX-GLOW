import React, { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Backdrop, ScrollProgress } from './components/effects';
import { Footer, Header } from './site/Layout';
import { Home } from './site/pages/Home';
import { About, Contact, Process, Projects, Services } from './site/pages/Pages';

const PrivacySection = lazy(() => import('./components/PrivacySection').then(m => ({ default: m.PrivacySection })));

const PAGES: Record<string, [string, React.FC]> = {
  '': ['Diseño que conecta. Tecnología que transforma.', Home],
  servicios: ['Servicios', Services],
  proyectos: ['Proyectos', Projects],
  proceso: ['Proceso', Process],
  nosotros: ['Nosotros', About],
  contacto: ['Contacto', Contact],
  privacidad: ['Aviso de privacidad', PrivacySection],
};

/** Ruta tomada del hash (#/servicios): funciona en cualquier alojamiento estático. */
const readRoute = () => {
  const id = window.location.hash.replace(/^#\/?/, '');
  return id in PAGES ? id : '';
};

export default function App() {
  const [page, setPage] = useState(readRoute);

  useEffect(() => {
    const onChange = () => setPage(readRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    document.title = `${page ? PAGES[page][0] + ' | ' : ''}Graphix Glow`;
  }, [page]);

  const Page = PAGES[page][1];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-ink text-white">
        <Backdrop />
        <ScrollProgress />
        <Header page={page} />
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
          <motion.main
            key={page}
            className="relative min-h-screen"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35 }}
          >
            <Suspense fallback={<div className="min-h-screen" />}><Page /></Suspense>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </MotionConfig>
  );
}
