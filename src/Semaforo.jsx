import React, { useState } from 'react';

export default function Semaforo() {
  // Lógica de JavaScript: Estado para controlar qué luz se encuentra activa
  const [luzActiva, setLuzActiva] = useState('rojo'); 

  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4 text-secondary fw-bold">Parte 2: Simulador de Semáforo</h2>
      
      {/* Estructura de la caja del semáforo con Bootstrap */}
      <div className="d-inline-block bg-dark p-4 rounded-4 mb-4 shadow-lg border border-secondary">
        {/* Luz Roja */}
        <div 
          className={`rounded-circle mb-3 ${luzActiva === 'rojo' ? 'bg-danger' : 'bg-secondary'}`} 
          style={{ 
            width: '110px', 
            height: '110px', 
            transition: '0.3s', 
            boxShadow: luzActiva === 'rojo' ? '0 0 25px #dc3545' : 'none' 
          }}>
        </div>
        
        {/* Luz Amarilla */}
        <div 
          className={`rounded-circle mb-3 ${luzActiva === 'amarillo' ? 'bg-warning' : 'bg-secondary'}`} 
          style={{ 
            width: '110px', 
            height: '110px', 
            transition: '0.3s', 
            boxShadow: luzActiva === 'amarillo' ? '0 0 25px #ffc107' : 'none' 
          }}>
        </div>
        
        {/* Luz Verde */}
        <div 
          className={`rounded-circle ${luzActiva === 'verde' ? 'bg-success' : 'bg-secondary'}`} 
          style={{ 
            width: '110px', 
            height: '110px', 
            transition: '0.3s', 
            boxShadow: luzActiva === 'verde' ? '0 0 25px #198754' : 'none' 
          }}>
        </div>
      </div>

      {/* Botones de interacción obligatorios */}
      <div className="mt-2">
        <button className="btn btn-danger mx-2 px-4 py-2 fw-bold shadow-sm" onClick={() => setLuzActiva('rojo')}>
          Luz Roja
        </button>
        <button className="btn btn-warning mx-2 px-4 py-2 fw-bold text-dark shadow-sm" onClick={() => setLuzActiva('amarillo')}>
          Luz Amarilla
        </button>
        <button className="btn btn-success mx-2 px-4 py-2 fw-bold shadow-sm" onClick={() => setLuzActiva('verde')}>
          Luz Verde
        </button>
      </div>
    </div>
  );
}