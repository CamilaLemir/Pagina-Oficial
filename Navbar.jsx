// src/components/Navbar.jsx
import React from 'react';

function Navbar() {
  return (
    <nav className="flex justify-between items-center py-4 border-b border-borde">
      {/* Logo Re.Activa */}
      <div className="logo">
        <h1 className="text-3xl font-extrabold text-acento">Re.Activa</h1>
      </div>
      
      {/* Botones de Navegación (C, MP, P) */}
      <div className="flex space-x-4">
        <button className="px-5 py-2 rounded-lg bg-acento text-black font-semibold hover:bg-opacity-80 transition-colors shadow-md">
          C
        </button>
        <button className="px-5 py-2 rounded-lg bg-acento text-black font-semibold hover:bg-opacity-80 transition-colors shadow-md">
          MP
        </button>
        <button className="px-5 py-2 rounded-lg bg-acento text-black font-semibold hover:bg-opacity-80 transition-colors shadow-md">
          P
        </button>
      </div>
    </nav>
  );
}

export default Navbar;