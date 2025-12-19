import React from 'react';

function BrevoForm() {
  return (
    <div className="text-center p-6">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg text-left">
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-gray-800">Guia de muestra</h3>
          <p className="text-sm text-gray-500">Formulario ficticio para mostrar el flujo.</p>
        </div>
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
            <label className="block text-sm font-medium text-gray-700">Interes principal</label>
            <select className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm">
              <option>Orientacion general</option>
              <option>Checklist de documentos</option>
              <option>Plan de accion</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Comentario</label>
            <textarea
              rows="4"
              placeholder="Mensaje de ejemplo para la demo."
              className="mt-2 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm"
            ></textarea>
          </div>
          <button
            type="button"
            className="w-full rounded-md bg-[#009483] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#007f6f]"
          >
            Obtener guia (demo)
          </button>
          <p className="text-xs text-gray-400 text-center">
            No se almacena ningun dato. Demo UI solamente.
          </p>
        </form>
      </div>
    </div>
  );
}

export default BrevoForm;
