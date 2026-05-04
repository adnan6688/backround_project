import { useState } from 'react'
import './App.css'
import BackgroundParticles from './BackgroundParticles'
import Carosule from './Carosule'

function App() {

  return (
    <>
   <BackgroundParticles />
      <div style={{ position: "relative", zIndex: 1 }}>
        <h1>Your Content</h1>
        <Carosule></Carosule>

      </div>
    </>
  )
}

export default App



// https://lightswind.com/components/team-carousel