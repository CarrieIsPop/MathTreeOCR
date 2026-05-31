import React from 'react'

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md py-4 px-8 fixed top-0 z-50 flex justify-between items-center">
      <div className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <span>🌳</span> MathTree <span className="text-primary">OCR</span>
      </div>
      <div className="hidden md:flex gap-6 text-gray-600 font-medium">
        <a href="#caracteristicas" className="hover:text-primary transition-colors">Características</a>
        <a href="#demo" className="hover:text-primary transition-colors">Cómo funciona</a>
      </div>
      
      <a 
        href="/MathTreeOCR.apk" 
        download="MathTreeOCR.apk"
        className="bg-gray-900 text-white px-5 py-2 rounded-full font-semibold hover:bg-gray-700 transition-colors cursor-pointer"
      >
        Descargar App
      </a>
    </nav>
  )
}

export default Navbar