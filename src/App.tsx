import { useState } from 'react'
import './App.css'
import BackgroundParticles from './BackgroundParticles'

function App() {

  return (
    <>
   <BackgroundParticles />
      <div style={{ position: "relative", zIndex: 1 }}>
        <h1>Your Content</h1>
      </div>
    </>
  )
}

export default App
