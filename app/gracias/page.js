import BannerGracias from '../../src/components/home/Banner-Gracias'
import BookAppointment from '../../src/components/home/BookAppointment'
import HeroContentGracias from '../../src/components/home/HeroContentGracias'

export default function Gracias() {
  return (
    <div className='w-full h-full flex flex-col'>
      <BannerGracias />
      <HeroContentGracias />
      <BookAppointment />
    </div>
  )
}
