import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react';
import { EMAIL, NAV, PHONE, SERVICES, wa } from './data';
import { button } from './ui';
import { Signature } from './Signature';

const Brand: React.FC = () => (
  <a href="/" aria-label="Graphix Glow, inicio" className="flex items-center gap-3">
    <img src="/brand/monograma-sm.webp" alt="" width={148} height={128} className="brand-mark h-10 w-auto" />
    <img src="/brand/logotipo.webp" alt="Graphix Glow" width={480} height={72} className="h-6 w-auto" />
  </a>
);

export const Header: React.FC<{ page: string }> = ({ page }) => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-4">
        <Brand />
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV.map(([id, label]) => (
            <a key={id} href={`/${id}`} aria-current={page === id ? 'page' : undefined} className={`nav-link text-sm font-semibold uppercase tracking-[0.025em] hover:text-white ${page === id ? 'text-white' : 'text-mute'}`}>
              {label}
            </a>
          ))}
          <a href="/contacto" className={`${button} !hidden xl:!inline-block whitespace-nowrap`}>Solicitar diagnóstico</a>
        </nav>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menú">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 bg-ink px-6 pb-6 lg:hidden">
          {NAV.map(([id, label]) => (
            <a key={id} href={`/${id}`} onClick={() => setOpen(false)} className={`py-3 text-lg ${page === id ? 'text-cyan' : ''}`}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
};

const Column: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-cyan">
      <span className="h-px w-6 bg-cyan/60" />{title}
    </p>
    <ul className="space-y-3.5 text-[15px] font-extralight text-silver">{children}</ul>
  </div>
);

const link = 'footer-link';

export const Footer: React.FC = () => (
  <footer className="footer relative overflow-hidden">
    <div aria-hidden className="brand-line h-px opacity-70" />

    <div className="mx-auto max-w-[1280px] px-6">
      {/* Cierre: la frase de la marca y el acceso directo a contacto */}
      <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 py-16 md:flex-row md:items-center md:py-20">
        <div>
          <img src="/brand/monograma-sm.webp" alt="" width={148} height={128} loading="lazy" className="footer-mark mb-7 h-16 w-auto" />
          <p className="text-[30px] leading-[1.15] tracking-[-0.035em] md:text-[46px]">
            Diseño que conecta.<br /><span className="text-glow">Tecnología que transforma.</span>
          </p>
        </div>
        <a href="/contacto" className="footer-orb group flex h-40 w-40 shrink-0 items-center justify-center rounded-full text-center">
          <span className="text-xs font-semibold uppercase leading-5 tracking-[0.22em]">
            Iniciemos<br />un proyecto
            <ArrowUpRight className="mx-auto mt-2 h-5 w-5 text-cyan transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </a>
      </div>

      <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr_1.3fr]">
        <Column title="Sitio">
          {NAV.map(([id, label]) => <li key={id}><a href={`/${id}`} className={link}>{label}</a></li>)}
        </Column>
        <Column title="Servicios">
          {SERVICES.map(s => <li key={s.title}><a href="/servicios" className={link}>{s.title}</a></li>)}
        </Column>
        <Column title="Contacto">
          <li><a href={wa('Hola Graphix Glow, quiero información.')} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp {PHONE}</a></li>
          <li><a href={`mailto:${EMAIL}`} className={`${link} break-all`}>{EMAIL}</a></li>
          <li className="flex items-center gap-3 pt-2 text-mute"><span className="footer-dot" />México y Latinoamérica</li>
        </Column>
      </div>
    </div>

    {/* Firma gigante con un brillo que la recorre */}
    <Signature />

    <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-7 text-xs tracking-wide text-mute">
      <span>© {new Date().getFullYear()} Graphix Glow. Todos los derechos reservados.</span>
      <div className="flex items-center gap-8">
        <a href="/privacidad" className={link}>Aviso de privacidad</a>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex cursor-pointer items-center gap-2 uppercase tracking-[0.2em] hover:text-white">
          Subir <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  </footer>
);
