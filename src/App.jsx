import React from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Features from './sections/Features'

function App() {
  return (
    <div className="w-full min-h-screen bg-[#F5F7FA] font-sans">
      <Navbar />
      <Hero />
      <Features /> {/* 🔥 La inyectamos aquí */}
    </div>
  )
}

export default App