import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Core } from '../../components/Core';
import { Marquee, Reveal, Words } from '../../components/effects';
import { CLIENTS, SERVICES, STEPS } from '../data';
import { CallToAction, Label, LogoPlate, Section, Title, button } from '../ui';

export const Home: React.FC = () => (
  <>
    <section className="mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 pt-28 pb-16 lg:grid-cols-2">
      <div>
        <Reveal><Label>Agencia de transformación digital con IA</Label></Reveal>
        <h1 className="text-[46px] sm:text-[68px] xl:text-[84px] leading-[1.04] tracking-[-0.04em]">
          <Words text="Diseño que conecta. Tecnología que transforma." glow={['conecta.', 'transforma.']} />
        </h1>
        <Reveal delay={0.6}>
          <p className="mt-8 max-w-[480px] text-lg font-extralight text-silver">
            Impulsamos tu marca con diseño, tecnología e inteligencia artificial: identidad, web, campañas y automatización en un solo lugar.
          </p>
        </Reveal>
        <Reveal delay={0.8} className="mt-10 flex flex-wrap items-center gap-8">
          <a href="#/contacto" className={button}>Solicitar diagnóstico</a>
          <a href="#/proyectos" className="link-line text-mute hover:text-white">Ver proyectos</a>
        </Reveal>
      </div>
      <Core />
    </section>

    {/* Franja de clientes: la lista se duplica para que el desplazamiento sea continuo */}
    <section className="relative border-y border-white/10 py-10">
      <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-mute">Marcas que han trabajado con nosotros</p>
      <div className="marquee overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map(copy => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-6 pr-6">
              {CLIENTS.map(client => <LogoPlate key={client.name} client={client} className="h-36 w-52 shrink-0 rounded-2xl" />)}
            </div>
          ))}
        </div>
      </div>
    </section>

    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label>Servicios</Label>
          <Title glow={['Soluciones,']}>Soluciones, no herramientas sueltas.</Title>
        </div>
        <a href="#/servicios" className="link-line text-mute hover:text-white">Ver todos los servicios</a>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ title, text, icon: Icon }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.12} className="h-full">
            <a href="#/servicios" className="card group flex h-full flex-col rounded-[24px] p-8">
              <Icon className="h-9 w-9 text-cyan transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" strokeWidth={1.25} />
              <h3 className="mt-8 text-2xl tracking-[-0.02em]">{title}</h3>
              <p className="mt-3 flex-1 font-extralight text-silver">{text}</p>
              <ArrowUpRight className="mt-6 h-5 w-5 text-mute transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan" />
            </a>
          </Reveal>
        ))}
        <Reveal delay={0.24} className="h-full">
          <a href="#/contacto" className="cta flex h-full flex-col justify-center rounded-[24px] p-8">
            <p className="text-2xl tracking-[-0.02em]">¿No sabes por dónde empezar?</p>
            <p className="mt-3 font-extralight text-silver">Pide un diagnóstico digital y te orientamos.</p>
          </a>
        </Reveal>
      </div>
    </Section>

    <div className="border-y border-white/10 py-4">
      <Marquee items={['Identidad', 'Web', 'Marketing', 'Inteligencia artificial', 'Automatización']} />
      <Marquee items={['De una idea', 'a una solución digital', 'Creatividad inteligente']} reverse outline />
    </div>

    <Section>
      <Label>Cómo trabajamos</Label>
      <Title glow={['digital.']}>De una idea a una solución digital.</Title>
      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.15}>
              <div className="brand-line mb-6 h-px" />
              <p className="text-glow text-5xl leading-none">{i + 1}</p>
              <h3 className="mt-5 text-xl">{step.title}</h3>
              <p className="mt-2 font-extralight text-silver">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>

    <CallToAction />
  </>
);
