import { useState, useCallback } from "react";

export function Welcome() {
  const [items, setItems] = useState([]);

  // Handler pakai useCallback biar gak bikin fungsi baru tiap render
  const addItem = useCallback(() => {
    setItems((prev) => [...prev, `Item ${prev.length + 1}`]);
  }, []);

  return (
    <div style={{ padding: "20px", border: "1px solid gray", borderRadius: "8px" }}>
      <h2>Daftar Item</h2>
      <button onClick={addItem}>Tambah Item</button>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
