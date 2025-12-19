'use client'

import React from 'react';
import './HeroContent3.css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function HeroContentGracias() {
  const [ref1, inView1] = useInView({ triggerOnce: true });
  const [ref2, inView2] = useInView({ triggerOnce: true });
  const [headerRef, headerInView] = useInView({ triggerOnce: true });

  return (
    <div className='min-h-screen flex flex-col justify-center bg-white'>
      <div className="pt-32 pb-32 pr-5 pl-5">
        <div className="text-center m-14">
          <motion.h4
            ref={headerRef}
            className="text-2xl lg:text-3xl font-bold tracking-wide uppercase"
            initial={{ opacity: 0, y: 50 }}
            animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.5 }}
          >
            ¿Necesitas orientacion y quieres<br />
            ver como seria el flujo?
          </motion.h4>
        </div>
        <div className='w-full flex flex-row justify-center'>
          <div className="flex flex-col lg:flex-row items-center justify-center text-center gap-3 max-w-5xl p-2">
            <motion.div
              ref={ref1}
              className="pro-img lg:w-full mb-4 lg:mb-0 lg:mr-4"
              initial={{ opacity: 0, y: 50 }}
              animate={inView1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p>
                <img
                  className="max-h-full max-w-full sm:max-h-96 sm:max-w-96 lg:max-w-full md:max-h-full mx-auto rounded-full"
                  src="/images/pro-pic.png"
                  alt="TuDivorcioInteligenteDemo"
                  title="TuDivorcioInteligenteDemo"
                />
              </p>
              <p className='mt-3'>
                <em>
                  <strong>Equipo TuDivorcioInteligenteDemo</strong>
                </em>
                <br />
                <br />
                <em>Consultoria legal (muestra)</em>
                <br />
                <em>Experiencia simulada para la demo</em>
              </p>
            </motion.div>
            <motion.div
              ref={ref2}
              className="inline-block align-top w-full md:w-3/5 text-justify text-lg italic text-gray-800"
              initial={{ opacity: 0, y: 50 }}
              animate={inView2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p>
                Este bloque demuestra como presentariamos una historia de marca y el valor del servicio. El contenido es ilustrativo y no representa a una persona real. <br />
                <br />
                En un sitio final, aqui se explicaria la metodologia, el enfoque del equipo y los siguientes pasos para una consulta real. <br />
                <br />
                En la demo solo mostramos el flujo, la tipografia y la estructura de la pagina.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroContentGracias;
