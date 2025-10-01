// src/components/Hero.jsx
import React from 'react';

function Hero() {
  const desafioDelDia = "Diseña un menu para una cafeteria"; // Referencia a Sharpen

  return (
    // **flex-grow** es la clave: hace que este componente ocupe todo el espacio restante.
    <section className="flex flex-col items-center flex-grow p-8">
      
      {/* Área del Desafío (Estilo Sharpen) */}
      <div className="w-full max-w-4xl text-center mb-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-texto-claro mb-8">
          Desafío del día: 
          <br />
          <span className="text-acento">{desafioDelDia}</span>
        </h2>
        
        {/* Botón Aleatorio */}
        <button className="px-10 py-4 rounded-xl bg-acento text-black text-xl font-bold hover:bg-opacity-90 transition-colors shadow-2xl">
          Generar Nuevo Desafío Aleatorio
        </button>
      </div>

      {/* --- Feed de la Comunidad (Estilo Pinterest) --- */}
      <h3 className="text-2xl font-semibold mt-12 mb-6">Proyectos recientes de la Comunidad</h3>
      
      {/* Contenedor para el Masonry Grid (simulado) */}
      <div className="w-full max-w-7xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Placeholder de Proyectos con altura variable */}
        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <div key={i} className="bg-gray-800 rounded-lg p-3 shadow-xl hover:shadow-acento/50 transition-shadow duration-300 cursor-pointer"
               style={{ height: i % 3 === 0 ? '300px' : '200px' }}>
            <p className="text-sm font-light opacity-70">Proyecto #{i}</p>
            <p className="font-semibold mt-1">Logo Moderno para Cafetería</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;