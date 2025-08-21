import { useState, useEffect, useDebugValue } from "react";

// Custom Hook
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Error reading localStorage:", error);
      return initialValue;
    }
  });

  // Update localStorage saat value berubah
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error writing localStorage:", error);
    }
  }, [key, value]);

  // Tambahin info ke React DevTools
  useDebugValue(`localStorage key: ${key}`);

  return [value, setValue];
}

// Komponen contoh
export function Welcome() {
  const [name, setName] = useLocalStorage("username", "");

  return (
    <div style={{ padding: 20 }}>
      <h2>useLocalStorage + useDebugValue</h2>
      <input
        type="text"
        placeholder="Masukkan nama..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Halo, {name || "Anonim"}!</p>
    </div>
  );
}
