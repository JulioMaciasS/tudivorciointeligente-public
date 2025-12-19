import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="bg-white pt-32 pb-32 pr-5 pl-5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div className='flex flex-col items-center justify-center'>
            <h2 className="text-4xl text-navy-900 mb-6 text-center lg:text-left">
              Contacto demo
            </h2>
            <div className='flex flex-col items-center justify-center self-center sm:max-w-[50vw] lg:items-start'>
              <p className="text-gray-600 mb-8 text-left lg:text-left lg:mx-0 lg:max-w-none">
                <span className='italic font-semibold'>Este es un ejemplo de seccion de contacto.</span><br /><br /> El formulario de la derecha
                simula una solicitud para mostrar el flujo, pero no envia datos reales.
              </p>

              <div className="space-y-6 lg:mx-0 lg:max-w-non w-full">
                <div className="flex flex-col items-start justify-start">
                  {/* Header row: Icon and Title */}
                  <div className="flex flex-row items-center">
                    <Phone className="h-6 w-6 text-[#009483] mr-2" />
                    <h3 className="font-medium text-navy-900">Teléfono</h3>
                  </div>
                  {/* Details row */}
                  <p className="text-gray-600 mt-1">+34 900 123 456</p>
                </div>

                <div className="flex flex-col items-start justify-start">
                  <div className="flex flex-row items-center">
                    <Mail className="h-6 w-6 text-[#009483] mr-2" />
                    <h3 className="font-medium text-navy-900">Email</h3>
                  </div>
                  <p className="text-gray-600 mt-1 break-all">contacto@tudivorciointeligentedemo.example</p>
                </div>

                <div className="flex flex-col items-start justify-start">
                  <div className="flex flex-row items-center">
                    <MapPin className="h-6 w-6 text-[#009483] mr-2" />
                    <h3 className="font-medium text-navy-900">Oficinas</h3>
                  </div>
                  <div className="space-y-4 mt-1">
                    <p className="text-gray-600">
                      Calle Muestra 123<br />
                      28000 Madrid, Espana
                    </p>
                    <p className="text-gray-600">
                      Avenida Referencia 45<br />
                      08000 Barcelona, Espana
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800">Formulario de ejemplo</h3>
              <p className="text-sm text-gray-500 mt-2">Los campos son solo demostrativos.</p>
              <form className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nombre</label>
                  <input
                    type="text"
                    placeholder="Nombre y apellido"
                    className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    placeholder="tu@email.example"
                    className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Tema</label>
                  <select className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm">
                    <option>Consulta inicial</option>
                    <option>Revision de documentos</option>
                    <option>Planificacion de pasos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Mensaje</label>
                  <textarea
                    rows="4"
                    placeholder="Cuantos detalles necesitas mostrar en la demo?"
                    className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm"
                  ></textarea>
                </div>
                <Link
                  href="/gracias"
                  className="block w-full rounded-md bg-[#009483] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#007f6f]"
                >
                  Enviar solicitud (demo)
                </Link>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
