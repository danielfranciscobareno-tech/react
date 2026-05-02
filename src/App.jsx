import Saludo from "./componets/Saludo";
import Lista from "./componets/Lista";
import { useState } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("Daniel");
  let entrada = "";

  return (
    <div>
      <h1 className="bg-info bg-opacity-10 border border-info border-start-0 rounded-end">
        hola
        <span className={nombre.length >= 4 ? "verde" : "rojo"}>{nombre}</span>
      </h1>
      <Saludo />
      <Lista />
      <input type="text" placeholder="Ingresa tu nombre" onChange={(e) => entrada = e.target.value} />
      <button onClick={() => setNombre(entrada)} className="btn btn-outline-success">Cambiar nombre input</button>
    </div>
  );
}
export default App;

