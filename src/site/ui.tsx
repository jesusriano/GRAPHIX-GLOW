import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Words } from '../components/effects';
import { CLIENTS, type Client } from './data';

export const button =
  'btn inline-block rounded-[24px] bg-electric px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.025em] text-white cursor-pointer';

export const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="mb-5 text-sm font-semibold uppercase tracking-[0.12em] text-cyan">
    <span className="brand-line mr-3 inline-block h-px w-10 align-middle" />{children}
  </p>
);

export const Title: React.FC<{ children: string; glow?: string[] }> = ({ children, glow }) => (
  <h2 className="text-[36px] md:text-[56px] leading-[1.08] tracking-[-0.035em]"><Words text={children} glow={glow} /></h2>
);

export const Section: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <section className={`mx-auto max-w-[1280px] px-6 py-16 md:py-24 ${className}`}>{children}</section>
);

/** Encabezado de cada página interior. */
export const PageHero: React.FC<{ label: string; title: string; glow?: string[]; text: string }> = ({ label, title, glow, text }) => (
  <header className="relative border-b border-white/10 pt-40 pb-16 md:pt-48 md:pb-24">
    <div className="mx-auto max-w-[1280px] px-6">
      <Reveal>
        <p className="mb-6 text-xs uppercase tracking-[0.2em] text-mute">
          <a href="/" className="hover:text-white">Inicio</a> <span className="mx-2 text-cyan">/</span> {label}
        </p>
      </Reveal>
      <h1 className="max-w-[900px] text-[44px] md:text-[76px] leading-[1.05] tracking-[-0.04em]"><Words text={title} glow={glow} /></h1>
      <Reveal delay={0.4}><p className="mt-7 max-w-[620px] text-lg font-extralight text-silver">{text}</p></Reveal>
    </div>
  </header>
);

const initials = (name: string) => name.replace(/^(Arreglos|XV) /, '').split(/[\s&]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2);

/** Placa con el logo del cliente; sin archivo de logo se muestra el nombre compuesto. */
export const LogoPlate: React.FC<{ client: Client; className?: string }> = ({ client, className = '' }) => (
  <div data-move={CLIENTS.indexOf(client) % 7} style={{ '--i': CLIENTS.indexOf(client) } as React.CSSProperties} className={`plate flex items-center justify-center overflow-hidden ${client.logo ? (client.dark ? 'plate-night' : 'plate-ice') : 'monogram'} ${className}`}>
    {client.logo ? (
      <img src={client.logo} alt={`Logo de ${client.name}`} loading="lazy" className="plate-logo h-full w-full object-contain p-[12%] transition-[scale] duration-700 group-hover:scale-110" />
    ) : (
      <div className="plate-logo text-center">
        <span className="text-glow block text-[52px] font-semibold leading-none tracking-tight">{initials(client.name)}</span>
        <span className="mt-3 block px-4 text-xs uppercase tracking-[0.2em] text-silver">{client.name}</span>
      </div>
    )}
  </div>
);

export const ClientCard: React.FC<{ client: Client }> = ({ client }) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9 }}
    whileHover={{ y: -10 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="card group flex flex-col overflow-hidden rounded-[24px]"
  >
    <LogoPlate client={client} className="aspect-[4/3]" />
    <div className="flex flex-1 flex-col p-7">
      <p className="text-xs uppercase tracking-[0.2em] text-cyan">{client.country}</p>
      <h3 className="mt-3 text-2xl tracking-[-0.02em]">{client.name}</h3>
      <p className="mt-2 flex-1 font-extralight text-silver">{client.work}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {client.tags.map(tag => <li key={tag} className="rounded-full border border-white/15 px-3 py-1 text-xs text-mute">{tag}</li>)}
      </ul>
      {client.url && (
        <a href={client.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-cyan hover:text-white">
          Visitar sitio <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
    </div>
  </motion.article>
);

export const CallToAction: React.FC = () => (
  <Section>
    <Reveal>
      <div className="cta rounded-[24px] px-8 py-14 text-center md:py-20">
        <h2 className="text-[32px] md:text-[52px] leading-tight tracking-[-0.035em]">¿Conversamos sobre tu proyecto?</h2>
        <p className="mx-auto mt-4 max-w-[520px] font-extralight text-silver">Cuéntanos qué quieres mejorar y diseñamos el siguiente paso.</p>
        <a href="/contacto" className={`${button} mt-9`}>Solicitar diagnóstico</a>
      </div>
    </Reveal>
  </Section>
);
