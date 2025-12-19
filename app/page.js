import HeroContent2 from '../src/components/home/HeroContent2'
import HeroContent1 from '../src/components/home/HeroContent1'
import Banner from '../src/components/home/Banner'
import HeroContent3 from '../src/components/home/HeroContent3'
import CustomModal from '../src/components/home/CustomModal'
import ContactSection from '../src/components/home/ContactSection'

export default function Home() {
  return (
    <div>
      <Banner/>
      <HeroContent1/>
      <HeroContent2/>
      <HeroContent3/>
      <ContactSection/>
      <CustomModal/>
    </div>
  )
}
