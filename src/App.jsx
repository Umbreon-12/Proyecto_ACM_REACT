//Este es el main como el principal arbol que vamos a manejar
import { useState } from "react";

function App(){
  const [count, setCount] = useState(0);

  const incremento = () =>{
    setCount(count + 1)
  }

  const decremento = () =>{
    setCount(count - 1)
  }

  return<>
    <div id="contenido">
      <div id="valor"><h2>{count}</h2></div>
      <div id="botones">
        <button className="boton" onClick={incremento}>Incrementa</button>
        <button className="boton" onClick={decremento}>Decrementa</button>
      </div>
    </div>
  </>

}

export default App