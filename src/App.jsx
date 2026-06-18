import Aos from 'aos'
import { useEffect, useState } from 'react'
import 'aos/dist/aos.css'

import HeroSection from './components/HeroSection'
import LoadingSpinner from './components/LoadingSpinner'
import Education from './components/Education'
import About from './components/About'
import PricingSection from './components/PricingSection'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'


function App() {
const [isLoading, setIsLoading] = useState(true);
  useEffect(()=>{
    const timer = setTimeout(()=>{
      setIsLoading(false)
      Aos.init({
        duration: 1000,
        once: false,
      })
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  if(isLoading){
    return <LoadingSpinner/>
  }
  
  return (
    <>
     <HeroSection/>
     <Education/>
     <About/>
     <PricingSection/>
     <Services/>
   <WhyUs/>
   <Footer/>
   <ScrollToTop/>
    </>
  )
}

export default App
