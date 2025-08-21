import { useReducer, useState } from "react";


export function Welcome() {
  const [tema, setTema] = useState(false);

  
  return (
    <div style={{ padding: "20px", border: "1px solid gray", borderRadius: "8px", backgroundColor: tema ? "#333" : "#fff", color: tema ? "#fff" : "#000" }}>

      <button onClick={() => setTema(!tema)}>
        Ganti Tema
      </button>
    </div>
  );
}
    