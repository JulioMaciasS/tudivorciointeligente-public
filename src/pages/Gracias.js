import React from 'react';
import BannerGracias from '../components/home/Banner-Gracias';
import BookAppointment from '../components/home/BookAppointment';
import HeroContentGracias from '../components/home/HeroContentGracias';

function Gracias() {
  return (
    <div className='w-full h-full flex flex-col'>
      <BannerGracias />
      <HeroContentGracias />
      <BookAppointment />
    </div>
  );
}

export default Gracias;