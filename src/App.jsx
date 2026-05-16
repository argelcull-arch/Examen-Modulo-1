import React, { useState } from 'react';
import Teoria from './Teoria';
import Semaforo from './Semaforo';

function App() {
  const [vista, setVista] = useState('teoria');

  return (
    <div>
      {/* Menú de Navegación requerido */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold text-info">Examen Parcial</span>
          <div className="collapse navbar-collapse show">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <button className={`nav-link btn btn-link fw-semibold ${vista === 'teoria' ? 'active text-info' : ''}`} onClick={() => setVista('teoria')}>Teoría React</button>
              </li>
              <li className="nav-item">
                <button className={`nav-link btn btn-link fw-semibold ${vista === 'semaforo' ? 'active text-info' : ''}`} onClick={() => setVista('semaforo')}>Práctica: Semáforo</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Renderizado dinámico según la opción seleccionada */}
      {vista === 'teoria' ? <Teoria /> : <Semaforo />}
    </div>
  );
}

export default App;