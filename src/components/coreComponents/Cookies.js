import React from 'react';

function Cookies() {
  return (
    <div className="min-h-screen bg-white px-6 py-16 text-gray-800">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Politica de cookies (demo)</h1>
        <p className="text-sm text-gray-500">Ultima actualizacion: May 1, 2025</p>
        <p>
          Este sitio es una demostracion. No usamos cookies de analitica ni publicidad. Los
          ejemplos a continuacion existen solo para mostrar el formato de la politica.
        </p>
        <h2 className="text-xl font-semibold">Cookies que podrian aparecer</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-600">
          <li>Preferencias basicas de la interfaz para esta demo.</li>
          <li>Datos temporales para ilustrar el flujo de formularios.</li>
          <li>Sesiones simuladas durante la navegacion.</li>
        </ul>
        <h2 className="text-xl font-semibold">Como controlar cookies</h2>
        <p>
          Puedes borrar o bloquear cookies desde la configuracion de tu navegador. Como esto es
          una demo, no existe ninguna dependencia real de cookies para el funcionamiento.
        </p>
        <h2 className="text-xl font-semibold">Contacto</h2>
        <p>
          Si tienes dudas sobre esta politica de muestra, escribe a
          <span className="font-semibold"> contacto@tudivorciointeligentedemo.example</span>.
        </p>
      </div>
    </div>
  );
}

export default Cookies;
