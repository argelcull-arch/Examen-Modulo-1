import React from 'react';

export default function Teoria() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-secondary fw-bold">Parte 1: Teoría React</h2>
      <div className="accordion shadow" id="accordionTeoria">
        
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
              1. ¿Qué hace el hook useState? Dé un ejemplo.
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionTeoria">
            <div className="accordion-body">
              Permite declarar y añadir variables de estado a componentes funcionales en React[cite: 14]. Sirve para almacenar datos dinámicos que, al ser modificados mediante su función de actualización, fuerzan el re-renderizado automático de la interfaz en el navegador. <br/><br/>
              <b>Ejemplo:</b> <code>const [luzActiva, setLuzActiva] = useState('rojo');</code>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
              2. ¿Qué es un fragmento (&lt;&gt;&lt;/&gt;) y para qué sirve?
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionTeoria">
            <div className="accordion-body">
              Es una sintaxis especial de React que permite agrupar una lista de elementos hijos sin necesidad de agregar nodos adicionales o contenedores extras (como un div innecesario) al DOM real[cite: 15]. Esto optimiza el rendimiento y mantiene limpio el árbol HTML final.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
              3. ¿Qué diferencia hay entre useContext y useState?
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionTeoria">
            <div className="accordion-body">
              <b>useState</b> gestiona y almacena el estado de manera estrictamente local y aislada dentro de un componente específico[cite: 16]. En cambio, <b>useContext</b> se utiliza para acceder a datos, funciones o estados globales compartidos a través de un Context, permitiendo que múltiples componentes distantes accedan a la información sin tener que pasar propiedades manualmente de un padre a un hijo (evitando el prop drilling)[cite: 16].
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour">
              4. ¿Cuál es la estructura básica de un componente funcional?
            </button>
          </h2>
          <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionTeoria">
            <div className="accordion-body">
              Es una función convencional de JavaScript que opcionalmente acepta un objeto con parámetros de entrada (denominado <code>props</code>) y obligatoriamente retorna una estructura de interfaz gráfica escrita en formato JSX, finalizando con su respectiva exportación para poder ser reutilizado[cite: 17]. <br/><br/>
              <code>
                function MiComponente(props) &#123; <br/>
                &nbsp;&nbsp;return &lt;h1&gt;Hola Mundo&lt;/h1&gt;; <br/>
                &#125; <br/>
                export default MiComponente;
              </code>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}