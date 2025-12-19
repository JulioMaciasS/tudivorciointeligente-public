'use client'

import React from 'react';
import './Banner.css';
import Link from 'next/link';

function Banner() {
  return (
    <div className="w-full flex flex-col items-center p-4 bg-gray-100 min-h-fit" id="banner" style={{ height: "60vh" }}>
      <h6 className="mb-2">&nbsp;</h6>
      <div className="font-bold mb-2 text-white p-3 border-2 border-white text-1xl sm:text-xl md:text-2xl">
        GUIA DE DEMOSTRACION
      </div>
      <p className="text-center text-white mb-16 font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-3">
        8 PASOS PARA ORDENAR <br />UN PROCESO LEGAL CON CLARIDAD
      </p>
      <Link className="custom-btn hover:cursor-pointer font-montserrat" href="/formulario-guia-gratuita">
        Ver la guia de muestra
      </Link>
    </div>
  );
}

export default Banner;
