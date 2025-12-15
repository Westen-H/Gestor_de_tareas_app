import React, { useState } from "react";
// import '../utils/index.css';

const TaskForm = () => {
// Crear varible de estado
const [tarea, setTarea] = useState({
    newTask: '',
    descripcion: '',
})

// Funcióon manejadora de envio
const handleSubmit = (e) => {
    e.preventDefault()
    console.log("El formulario se ha enviado")
}

// Crear metodo para los imput --> así actualizar los cambios 
const handleTareaInput = (e) => {
    setTarea({...tarea, newTask: e.target.value})
    console.log(e.target.value)
}

// const handleDescripcionInput = (e) => {
//     setTarea({...tarea, newTask: e.target.value})
//     console.log(e.target.value)
// }


  return (
    <form onSubmit={handleSubmit}>
       {/* */}
      <fieldset>
        <label htmlFor="">Tarea nueva</label>
        <input 
            type="text" 
            name="newTask" 
            id="" 
            onChange={handleTareaInput}
        />
        <textarea 
            name="" 
            id="" 
            placeholder="  Descripción...">
            
        </textarea>
      </fieldset>

      <fieldset>
        <label htmlFor="">Fecha</label>
        <input 
        type="date" 
        name="" 
        id=""
        // onChange={handleTareaInput} 
        />
      </fieldset>

      <fieldset>
        <label htmlFor="">Prioridad: </label>
        <input type="range" name="" id="" min="1" max="3" value="3" />
      </fieldset>

    <input type="submit" value="Enviar" />

    </form>
  );
};

export default TaskForm;
