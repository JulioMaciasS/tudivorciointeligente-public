import React from 'react';

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white px-6 py-16 text-gray-800">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Politica de privacidad (demo)</h1>
        <p className="text-sm text-gray-500">Ultima actualizacion: May 1, 2025</p>
        <p>
          Este sitio es una demostracion para mostrar el flujo y el estilo de una web legal.
          No recopilamos datos reales ni prestamos servicios legales.
        </p>
        <h2 className="text-xl font-semibold">Datos que podrian solicitarse</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-600">
          <li>Nombre y correo de ejemplo en formularios ficticios.</li>
          <li>Preferencias de consulta simuladas.</li>
          <li>Mensajes de muestra dentro del flujo UI.</li>
        </ul>
        <h2 className="text-xl font-semibold">Uso de la informacion</h2>
        <p>
          Los datos de ejemplo se usan solo para mostrar pantallas. No se almacenan ni se
          comparten con terceros.
        </p>
        <h2 className="text-xl font-semibold">Retencion y seguridad</h2>
        <p>
          Al ser una demo, no conservamos informacion personal. Si adaptas este proyecto para
          un entorno real, deberas definir politicas de retencion y seguridad apropiadas.
        </p>
        <h2 className="text-xl font-semibold">Contacto</h2>
        <p>
          Para dudas sobre esta politica de muestra, escribe a
          <span className="font-semibold"> contacto@tudivorciointeligentedemo.example</span>.
        </p>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
