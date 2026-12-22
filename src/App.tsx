import React, { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Backdrop, ScrollProgress } from './components/effects';
import { Footer, Header } from './site/Layout';
import { SEO, SITE, pathOf } from './site/seo';
import { Home } from './site/pages/Home';
import { About, Contact, Process, Projects, Services } from './site/pages/Pages';

const PrivacySection = lazy(() => import('./components/PrivacySection').then(m => ({ default: m.PrivacySection })));

const PAGES: Record<string, React.FC> = {
  '': Home,
  servicios: Services,
  proyectos: Projects,
  proceso: Process,
  nosotros: About,
  contacto: Contact,
  privacidad: PrivacySection,
};

const pageOf = (pathname: string) => {
  const id = pathname.replace(/^\/|(\.html)?\/?$/g, '');
  return id in PAGES ? id : '';
};

/** Cada página tiene su propia dirección (/servicios). Los enlaces antiguos (#/servicios) se traducen. */
const readRoute = () => {
  const { hash, pathname } = window.location;
  if (hash.startsWith('#/')) window.history.replaceState(null, '', `/${hash.slice(2)}`);
  return pageOf(hash.startsWith('#/') ? window.location.pathname : pathname);
};

export default function App({ initialPage }: { initialPage?: string }) {
  const [page, setPage] = useState(() => initialPage ?? readRoute());

  useEffect(() => {
    const onChange = () => setPage(readRoute());
    // Los enlaces internos cambian de página sin recargar el sitio.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute('href');
      if (!href?.startsWith('/') || a.target || !(href.slice(1) in PAGES)) return;
      e.preventDefault();
      if (href !== window.location.pathname) window.history.pushState(null, '', href);
      onChange();
    };
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onChange);
    window.addEventListener('hashchange', onChange);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onChange);
      window.removeEventListener('hashchange', onChange);
    };
  }, []);

  useEffect(() => {
    const { title, description } = SEO[page];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + pathOf(page));
  }, [page]);

  const Page = PAGES[page];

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
