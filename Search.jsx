// src/components/Search.jsx
import React from 'react';

function Search() {
  return (
    // Estilos de la barra de búsqueda
    <label className="flex items-center gap-2 border border-borde rounded-full p-2 bg-fondo-principal max-w-xl w-full">
      {/* Ícono de búsqueda */}
      <svg className="h-5 w-5 opacity-70 ml-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
        <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
          <circle cx="20" cy="20" r="16"></circle>
          <path d="m32 32l11 11"></path>
        </g>
      </svg>
      <input 
        type="search" 
        required 
        placeholder="Buscar desafíos, proyectos, comunidad..." 
        className="flex-grow bg-transparent outline-none text-texto-claro placeholder:text-texto-claro/70"
      />
      {/* Botón de filtros */}
      <button className="ml-2 px-3 py-1 bg-gray-700 text-texto-claro rounded-full text-sm hover:bg-gray-600 transition-colors">
        Filtros
      </button>
    </label>
  );
}

export default Search;