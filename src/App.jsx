import React, { useEffect, useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Navbar/Hero/Hero'
import About from './Components/Navbar/About/About'
import Services from './Components/Navbar/Services/Services'
import MyWork from './Components/MyWork/MyWork'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Certificates from './Components/Certificates/Certificates'
import Research from './Components/Research/Research'


const App = () => {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const isResearchOnly = hash === '#research'

  return (
    <div>
      <Navbar/>
      {isResearchOnly ? (
        <>
          <Research/>
          <Footer/>
        </>
      ) : (
        <>
          <Hero/>
          <About/>
          <Services/>
          {/* Research hidden from homepage */}
          <Certificates/>
          <MyWork/>
          <Contact/>
          <Footer/>
        </>
      )}
    </div>
  )
}

export default App