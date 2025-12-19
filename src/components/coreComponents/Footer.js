import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
<div className="flex flex-col gap-8">

         {/* Left Column: Logo and short text */}
         <div className="flex flex-col">
          <div className="flex flex-row justify-center items-center max-w-fit">
            <img src="/images/showcase-mark.svg" width="44" height="44" alt="TuDivorcioInteligenteDemo" className="mx-auto"/>
            <span className="ml-2" style={{letterSpacing: "6px"}}>TuDivorcioInteligenteDemo</span>
          </div>
            {/* <p className="text-gray-400 text-sm">
            Claridad, Confianza y Control en Cada Paso
            </p> */}
          </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Middle Column: Explore Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Explora proyectos de muestra</h3>
            <ul className="space-y-4">
              <li>
                <a 
                  href="https://example.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex flex-col items-start space-x-3 hover:text-[#009483]"
                >
                  <img 
                    src="/images/partner-aurora.svg" 
                    alt="Aurora Projects" 
                    className="h-16 w-36 object-contain"
                  />
                  <p className="font-light"><span className='underline'>Aurora Projects</span> - Plantillas legales y recursos demo</p>
                </a>
              </li>
              <li>
                <a 
                  href="https://example.org" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex  flex-col items-start  space-x-3 hover:text-[#009483]"
                >
                  <img 
                    src="/images/partner-horizon.svg" 
                    alt="Horizon Legal Lab" 
                    className="h-16 w-32 object-contain"
                  />
                  <p className="font-light"><span className='underline'>Horizon Legal Lab</span> - Flujos de atencion y automatizaciones demo</p>
                  </a>
              </li>
            </ul>
          </div>
                    {/* Right Column: Location */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Ubicaciones de ejemplo</h3>
            <div className="w-full rounded-lg border border-gray-600 bg-gray-800/40 p-6">
              <p className="text-sm text-gray-300">Mapa de ejemplo</p>
              <div className="mt-4 overflow-hidden rounded-md border border-gray-700">
                <iframe
                  title="Mapa demo"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-3.712%2C40.406%2C-3.676%2C40.426&layer=mapnik&marker=40.4168%2C-3.7038"
                  width="100%"
                  height="240"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="mt-4 text-sm text-gray-400 space-y-2">
                <p>Calle Muestra 123, 28000 Madrid</p>
                <p>Avenida Referencia 45, 08000 Barcelona</p>
              </div>
            </div>
          </div>
        </div>
</div>
        {/* Lower Section */}
        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} TuDivorcioInteligenteDemo. Todos los derechos reservados.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-sm text-gray-400 hover:text-[#009483]">
                Politica de privacidad
              </Link>
              <Link href="/cookies" className="text-sm text-gray-400 hover:text-[#009483]">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
