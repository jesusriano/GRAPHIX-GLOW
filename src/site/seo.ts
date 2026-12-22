/** Título y descripción de cada página: los usan la navegación y el HTML que leen los buscadores. */
export const SITE = 'https://graphixglow.com';

export const SEO: Record<string, { title: string; description: string }> = {
  '': {
    title: 'Graphix Glow | Agencia de diseño, desarrollo web e IA',
    description: 'Agencia de transformación digital en México y Latinoamérica: identidad y diseño, marketing, páginas web, inteligencia artificial y automatización.',
  },
  servicios: {
    title: 'Servicios de diseño, marketing, web e IA | Graphix Glow',
    description: 'Identidad de marca, marketing digital, páginas web y tiendas en línea, inteligencia artificial, automatización, consultoría y capacitación.',
  },
  proyectos: {
    title: 'Proyectos y clientes | Graphix Glow',
    description: 'Marcas de México y Colombia que han confiado en Graphix Glow para su identidad, su presencia digital y sus herramientas de venta.',
  },
  proceso: {
    title: 'Cómo trabajamos | Graphix Glow',
    description: 'Nuestro proceso: comunicación directa, alcance y entregables definidos desde el inicio y enfoque en los objetivos de tu negocio.',
  },
  nosotros: {
    title: 'Nosotros | Graphix Glow',
    description: 'Conoce Graphix Glow, agencia de transformación digital que integra estrategia, diseño, tecnología y automatización.',
  },
  contacto: {
    title: 'Contacto y diagnóstico | Graphix Glow',
    description: 'Cuéntanos qué quieres mejorar. Escríbenos por WhatsApp o correo y diseñamos contigo el siguiente paso.',
  },
  privacidad: {
    title: 'Aviso de privacidad | Graphix Glow',
    description: 'Aviso de privacidad de Graphix Glow: qué datos tratamos, con qué finalidad y cómo ejercer tus derechos.',
  },
};

export const pathOf = (page: string) => `/${page}`;
