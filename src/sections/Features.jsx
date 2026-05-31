import React from 'react'

const Features = () => {
  const caracteristicas = [
    {
      icono: "📸",
      titulo: "Cámara y ML Kit offline",
      descripcion: "Escanea fórmulas matemáticas directamente desde la cámara o galería sin necesidad de internet."
    },
    {
      icono: "🌳",
      titulo: "Árbol Binario de Expresión",
      descripcion: "El motor analiza la sintaxis, respeta jerarquías y paréntesis, construyendo una estructura de nodos."
    },
    {
      icono: "👆",
      titulo: "Lienzo Interactivo",
      descripcion: "Dibuja el árbol de forma dinámica en pantalla usando un Canvas nativo con soporte para Pinch-to-Zoom."
    },
    {
      icono: "💾",
      titulo: "Historial Local (JSON)",
      descripcion: "Tus operaciones se guardan de forma segura en el almacenamiento interno del dispositivo."
    }
  ]

  return (
    <section id="caracteristicas" className="py-20 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ingeniería detrás de la App</h2>
          <p className="text-lg text-gray-500">Todo lo aprendido en el quinto ciclo, aplicado en un solo proyecto.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {caracteristicas.map((item, index) => (
            <div key={index} className="p-8 rounded-2xl bg-[#F5F7FA] border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-6">{item.icono}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{item.titulo}</h3>
              <p className="text-gray-600 leading-relaxed">{item.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features