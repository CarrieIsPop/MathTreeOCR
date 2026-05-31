import React from 'react'
import capturaApp from '../assets/captura.png'

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-8 flex flex-col md:flex-row items-center justify-center min-h-screen max-w-7xl mx-auto gap-12">
      
      {/* Lado Izquierdo: Textos y Botones */}
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Resuelve matemáticas con <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">
            Inteligencia Artificial
          </span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
          Escanea cualquier fórmula matemática con tu cámara, visualiza su estructura en un Árbol Binario interactivo y obtén el resultado al instante 100% offline.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-red-200 hover:-translate-y-1 transition-all">
            Ver Demostración
          </button>
          <button className="bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all shadow-sm">
            Ver en GitHub
          </button>
        </div>
      </div>

      <div className="flex-1 w-full flex justify-center mt-10 md:mt-0">
        <div className="w-72 h-[600px] bg-gray-200 rounded-[3rem] border-8 border-gray-800 shadow-2xl flex items-center justify-center relative overflow-hidden">
          <img 
            src={capturaApp} 
            alt="Captura de la App MathTree OCR" 
            className="w-full h-full object-cover" 
          />
        </div>
      </div>
      
    </section>
  )
}

export default Hero