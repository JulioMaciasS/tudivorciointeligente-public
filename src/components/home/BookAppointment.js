import React from 'react';

function BookAppointment() {
  return (
    <div className="bg-white rounded-lg shadow-md flex flex-col items-center">
      <div className="pb-20 w-full max-w-5xl px-6">
        <div className="text-center mb-14">
          <h4 className="text-2xl sm:text-3xl font-bold tracking-wide uppercase">
            Agenda de muestra
          </h4>
          <p className="mt-3 text-sm text-gray-500">
            Esta grilla simula una reserva, sin integraciones reales.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Lunes 10:00 - 10:45',
            'Martes 12:30 - 13:15',
            'Miercoles 16:00 - 16:45',
            'Jueves 09:30 - 10:15',
            'Viernes 11:00 - 11:45',
            'Sabado 10:00 - 10:45'
          ].map((slot) => (
            <div key={slot} className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
              <p className="font-semibold text-gray-900">{slot}</p>
              <p className="mt-2 text-xs text-gray-500">Disponibilidad demo</p>
              <button
                type="button"
                className="mt-4 w-full rounded-md border border-[#009483] px-3 py-2 text-xs font-semibold text-[#009483] transition hover:bg-[#009483] hover:text-white"
              >
                Reservar (demo)
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookAppointment;
