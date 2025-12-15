import Header from "./components/Header";
import Footer from "./components/Footer";

import { useState } from "react";

function App() {
  // Recoger información del formularío en el estado y establecerlo
  const [newTask, setTask] = useState({
    task: "",
    descripcion: "",
  });

  // Función manejadora de envio
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(newTask)
    console.log("El formulario se ha enviado");
  };

  // los input con vincular las propiedades del formulario mediante el envento onchange
  const handleInput = (e) => {
    // se ejecuta con cada letra que se escribe en el imput
    // console.log(e.target.value);

    // Desestructurar los inputs
    const { name, value } = e.target;

    // Actualizar las variables de estado con el nuevo valor
    setTask({
      ...newTask,
      [name]: value,
    });
  };

  return (
    <>
      {/* Header */}
      <div className="header_container">
        <Header />
      </div>

      {/* Fooorm */}
      <div className="main_container">
        <form onSubmit={handleSubmit}>
          <fieldset>
            <label htmlFor="task">Añadir tarea</label>
            <input
              type="text"
              id="task"
              name="task"
              placeholder=" tarea..."
              onChange={handleInput}
              value={newTask.task}
            />
          </fieldset>

          <fieldset>
            <label htmlFor="descripcion"></label>
            <textarea
              name="descripcion"
              id="descripcion"
              placeholder=" descripción..."
              onChange={handleInput}
              value={newTask.descripcion}
            />
          </fieldset>

          <button>Enviar</button>
        </form>

      <button onClick={() => setTask({task: '', descripcion: ''})}>Reset</button>
      </div>

      {/* Tasks */}
      <div></div>

      {/* Footer*/}
      <div className="footer_container">
        <Footer />
      </div>
    </>
  );
}

export default App;
