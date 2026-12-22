import { Palette, Megaphone, Globe, Bot, GraduationCap } from 'lucide-react';

export const WHATSAPP = '525539469253';
export const PHONE = '+52 55 3946 9253';
export const EMAIL = 'graphixglow@gmail.com';

export const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const NAV = [
  ['', 'Inicio'],
  ['servicios', 'Servicios'],
  ['proyectos', 'Proyectos'],
  ['proceso', 'Proceso'],
  ['nosotros', 'Nosotros'],
  ['contacto', 'Contacto'],
];

export const SERVICES = [
  {
    title: 'Identidad y diseño', icon: Palette,
    text: 'Damos a tu marca una imagen coherente y reconocible en cada punto de contacto.',
    items: ['Naming y dirección visual', 'Logotipos e identidad corporativa', 'Piezas gráficas y presentaciones', 'Materiales comerciales'],
  },
  {
    title: 'Marketing y crecimiento', icon: Megaphone,
    text: 'Contenido y campañas con un objetivo claro, medidos y optimizados.',
    items: ['Gestión de redes sociales', 'Estrategia de contenido', 'Campañas en Meta Ads', 'Optimización y reportes'],
  },
  {
    title: 'Web y comercio digital', icon: Globe,
    text: 'Sitios pensados para convertir visitas en contactos.',
    items: ['Landing pages y sitios corporativos', 'Tiendas en línea y catálogos', 'Formularios de contacto', 'Experiencia de usuario'],
  },
  {
    title: 'Inteligencia artificial y automatización', icon: Bot,
    text: 'IA aplicada a tareas concretas, donde realmente aporta valor.',
    items: ['Chatbots y asistentes para WhatsApp', 'Automatización de procesos', 'Generación de contenido', 'Flujos de trabajo con IA'],
  },
  {
    title: 'Consultoría y capacitación', icon: GraduationCap,
    text: 'Te acompañamos a elegir las herramientas correctas y a usarlas.',
    items: ['Diagnóstico digital', 'Asesoría de herramientas', 'Formación práctica', 'Acompañamiento en la implementación'],
  },
];

export interface Client {
  name: string;
  work: string;
  country: string;
  tags: string[];
  logo?: string;
  dark?: boolean;
  url?: string;
}

export const CLIENTS: Client[] = [
  { name: 'Eco Glamping Chinauta', work: 'Portal turístico, branding y marketing', country: 'Colombia', tags: ['Web', 'Identidad', 'Marketing'], logo: '/clientes/chinauta.webp' },
  { name: 'Essenya Spa', work: 'Plataforma web con reservas y automatización de citas', country: 'México', tags: ['Web', 'Automatización'], logo: '/clientes/essenya.webp' },
  { name: 'Spa Río Cristales', work: 'Sitio web, identidad visual y experiencia digital', country: 'México', tags: ['Web', 'Identidad'], logo: '/clientes/rio-cristales.webp' },
  { name: 'RIASEAL Asociados', work: 'Sitio web corporativo e identidad digital', country: 'México', tags: ['Web', 'Identidad'], logo: '/clientes/riaseal.webp', url: 'https://riasealasociados.com/' },
  { name: 'Inspiración Spa', work: 'Sitio web, branding y experiencia digital', country: 'Colombia', tags: ['Web', 'Identidad'], logo: '/clientes/inspiracion.webp', dark: true, url: 'https://inspiracion-spa.vercel.app/' },
  { name: 'Arreglos Nas & Lizz', work: 'Catálogo digital y diseño gráfico', country: 'México', tags: ['Web', 'Identidad'], logo: '/clientes/nas-lizz.webp' },
  { name: 'XV Fernanda Kaori', work: 'Invitación digital con confirmación de asistencia', country: 'México', tags: ['Web'] },
];

export const STEPS = [
  { title: 'Diagnóstico', text: 'Escuchamos qué necesita tu negocio, quiénes son tus clientes y qué quieres mejorar.', points: ['Conversación inicial', 'Revisión de tu presencia digital', 'Objetivos claros'] },
  { title: 'Propuesta', text: 'Definimos por escrito qué se hace, cuándo se entrega y cuánto cuesta.', points: ['Alcance y entregables', 'Tiempos y revisiones', 'Costos y lo que no incluye'] },
  { title: 'Diseño y desarrollo', text: 'Construimos la solución y la revisamos contigo en cada etapa.', points: ['Primeros bocetos', 'Avances revisables', 'Ajustes acordados'] },
  { title: 'Entrega y acompañamiento', text: 'Publicamos, te capacitamos y ajustamos según los resultados.', points: ['Publicación', 'Capacitación', 'Seguimiento'] },
];

export const VALUES = [
  ['Innovación', 'Explorar nuevas herramientas con criterio.'],
  ['Claridad', 'Explicar lo complejo de forma sencilla.'],
  ['Excelencia', 'Cuidar cada detalle y cada entrega.'],
  ['Responsabilidad', 'Cumplir lo prometido y comunicar límites.'],
  ['Colaboración', 'Construir soluciones junto al cliente.'],
  ['Resultados', 'Priorizar el impacto sobre el adorno.'],
];
