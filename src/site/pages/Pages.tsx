import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Check, Mail, MessageCircle } from 'lucide-react';
import founderPhoto from '../../assets/images/regenerated_image_1785569753971.jpg';
import { Reveal } from '../../components/effects';
import { CLIENTS, EMAIL, PHONE, SERVICES, STEPS, VALUES, wa } from '../data';
import { CallToAction, ClientCard, Label, PageHero, Section, Title, button } from '../ui';

export const Services: React.FC = () => (
  <>
    <PageHero label="Servicios" title="Soluciones para cada etapa de tu negocio." glow={['negocio.']} text="Integramos marca, contenido, pauta, web y automatización, con alcance y entregables definidos desde el inicio." />
    <Section className="space-y-6">
      {SERVICES.map(({ title, text, items, icon: Icon }, i) => (
        <Reveal key={title}>
          <article className="card group grid gap-8 rounded-[24px] p-8 md:grid-cols-[90px_1fr_1fr] md:p-12">
            <div>
              <Icon className="h-12 w-12 text-cyan transition-transform duration-500 group-hover:scale-110" strokeWidth={1} />
              <span className="mt-4 block text-sm text-mute">0{i + 1}</span>
            </div>
            <div>
              <h2 className="text-[28px] md:text-[36px] leading-tight tracking-[-0.03em]">{title}</h2>
              <p className="mt-4 max-w-[420px] text-lg font-extralight text-silver">{text}</p>
              <a href={wa(`Hola Graphix Glow, me interesa el servicio de ${title}.`)} target="_blank" rel="noopener noreferrer" className="link-line mt-7 inline-block text-sm text-cyan">
                Preguntar por este servicio
              </a>
            </div>
            <ul className="space-y-4">
              {items.map(item => (
                <li key={item} className="flex gap-3 border-b border-white/10 pb-4 text-silver">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-cyan" />{item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </Section>
    <CallToAction />
  </>
);

const FILTERS = ['Todos', 'Web', 'Identidad', 'Marketing', 'Automatización'];

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState(FILTERS[0]);
  const shown = CLIENTS.filter(c => filter === 'Todos' || c.tags.includes(filter));
  return (
    <>
      <PageHero label="Proyectos" title="Marcas que han confiado en nosotros." glow={['confiado']} text="Negocios de México y Colombia con los que hemos construido identidad, presencia digital y herramientas para vender mejor." />
      <Section>
        <div role="group" aria-label="Filtrar proyectos" className="flex flex-wrap gap-3">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition ${filter === f ? 'border-electric bg-electric text-white' : 'border-white/15 text-mute hover:border-cyan hover:text-white'}`}>
              {f}
            </button>
          ))}
        </div>
        <motion.div layout className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map(client => <ClientCard key={client.name} client={client} />)}
          </AnimatePresence>
        </motion.div>
      </Section>
      <CallToAction />
    </>
  );
};

export const Process: React.FC = () => (
  <>
    <PageHero label="Proceso" title="Claro desde el primer día." glow={['primer']} text="Comunicación directa, entregables definidos y enfoque en objetivos. Así llevamos cada proyecto." />
    <Section>
      <ol className="relative space-y-12 md:space-y-16">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <Reveal>
              <article className="card grid gap-8 rounded-[24px] p-8 md:grid-cols-[160px_1fr_1fr] md:p-12">
                <p className="text-glow text-[96px] leading-none">{i + 1}</p>
                <div>
                  <h2 className="text-[30px] tracking-[-0.03em]">{step.title}</h2>
                  <p className="mt-3 text-lg font-extralight text-silver">{step.text}</p>
                </div>
                <ul className="space-y-3">
                  {step.points.map(point => <li key={point} className="flex gap-3 text-silver"><Check className="mt-1 h-4 w-4 shrink-0 text-cyan" />{point}</li>)}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
    <CallToAction />
  </>
);

const Founder: React.FC = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <div ref={ref} className="halo w-full max-w-[440px]">
      <div className="aspect-[3/4] overflow-hidden rounded-[24px]">
        <motion.img src={founderPhoto} alt="Jesús Riaño, fundador y CEO de Graphix Glow" style={{ y, scale: 1.18 }} className="h-full w-full object-cover" />
      </div>
    </div>
  );
};

export const About: React.FC = () => (
  <>
    <PageHero label="Nosotros" title="Creatividad que se convierte en soluciones." glow={['soluciones.']} text="Somos una agencia de transformación digital que integra estrategia, diseño, tecnología y automatización." />
    <Section>
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <figure>
          <Founder />
          <figcaption className="mt-6">
            <span className="block text-xs uppercase tracking-[0.2em] text-cyan">Fundador y CEO</span>
            <span className="text-[27px]">Jesús Riaño</span>
          </figcaption>
        </figure>
        <div className="space-y-12">
          {[
            ['Propósito', 'Hacer que la tecnología y el diseño avanzado sean herramientas prácticas para que empresas y emprendedores crezcan, se diferencien y trabajen mejor.'],
            ['Misión', 'Diseñar e implementar soluciones digitales integrales, combinando creatividad, inteligencia artificial y pensamiento estratégico para resolver necesidades reales de negocio.'],
            ['Visión', 'Ser una agencia referente en transformación digital para pequeñas y medianas empresas de México y Latinoamérica, reconocida por unir diseño de alto nivel, tecnología útil y ejecución confiable.'],
          ].map(([title, text]) => (
            <Reveal key={title}>
              <Label>{title}</Label>
              <p className="text-xl font-extralight leading-relaxed text-silver">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
    <Section>
      <Label>Valores</Label>
      <Title glow={['guía.']}>Lo que nos guía.</Title>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VALUES.map(([title, text], i) => (
          <Reveal key={title} delay={(i % 3) * 0.12}>
            <div className="card h-full rounded-[24px] p-8">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-3 font-extralight text-silver">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
    <CallToAction />
  </>
);

const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');

  const text = `Hola Graphix Glow, soy ${name}. Me interesa: ${service}. ${message}`;
  const field = 'mt-1 w-full border-b border-white/25 bg-transparent py-3 text-lg font-extralight text-white outline-none focus:border-cyan';

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(wa(text), '_blank', 'noopener');
  };

  return (
    <form onSubmit={submit} className="card space-y-8 rounded-[24px] p-8 md:p-10">
      <label className="block text-sm text-mute">
        Tu nombre
        <input required value={name} onChange={e => setName(e.target.value)} autoComplete="name" className={field} />
      </label>
      <label className="block text-sm text-mute">
        ¿Qué necesitas?
        <select value={service} onChange={e => setService(e.target.value)} className={`${field} !bg-ink`}>
          {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
        </select>
      </label>
      <label className="block text-sm text-mute">
        Cuéntanos de tu proyecto
        <textarea required rows={3} value={message} onChange={e => setMessage(e.target.value)} className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className={button}>Enviar por WhatsApp</button>
        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(service)}&body=${encodeURIComponent(text)}`} className="text-mute underline underline-offset-4 hover:text-white">
          o enviar por correo
        </a>
      </div>
      <p className="text-xs text-mute">
        Al escribirnos aceptas nuestro <a href="#/privacidad" className="text-cyan underline">aviso de privacidad</a>.
      </p>
    </form>
  );
};

export const Contact: React.FC = () => (
  <>
    <PageHero label="Contacto" title="Conversemos sobre tu proyecto." glow={['proyecto.']} text="Escríbenos por el medio que prefieras y cuéntanos qué quieres mejorar." />
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          <a href={wa('Hola Graphix Glow, quiero información.')} target="_blank" rel="noopener noreferrer" className="card block rounded-[24px] p-8">
            <MessageCircle className="h-8 w-8 text-cyan" strokeWidth={1.25} />
            <p className="mt-5 text-xl">WhatsApp</p>
            <p className="mt-1 font-extralight text-silver">{PHONE}</p>
          </a>
          <a href={`mailto:${EMAIL}`} className="card block rounded-[24px] p-8">
            <Mail className="h-8 w-8 text-cyan" strokeWidth={1.25} />
            <p className="mt-5 text-xl">Correo</p>
            <p className="mt-1 break-all font-extralight text-silver">{EMAIL}</p>
          </a>
        </div>
        <Reveal><ContactForm /></Reveal>
      </div>
    </Section>
  </>
);
