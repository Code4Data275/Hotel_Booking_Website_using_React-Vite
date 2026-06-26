import Hero from '../Components/Hero'
import About from '../Components/About'
import AmenitiesH from '../Components/AmenitiesH'
import AccomodationH from '../Components/AccomodationH'
import Glimpse from '../Components/Glimpse'
import Header from './Header'
import Footer from './Footer'

function Home() {
  return (
    <>
      <section id='hero'>
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id='amenities'>
        <AmenitiesH />
      </section>
      <section id="accomodation">
        <AccomodationH />
      </section>
      <section id="glimpse">
        <Glimpse />
      </section>
    </>
  )
}

export default Home
