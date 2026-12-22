import { prerenderToNodeStream } from 'react-dom/static';
import App from './App';
export { SEO, SITE, pathOf } from './site/seo';
export { EMAIL, PHONE, SERVICES } from './site/data';

/** HTML completo de una página, para que los buscadores lo lean sin ejecutar JavaScript. */
export async function render(page: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(<App initialPage={page} />);
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
