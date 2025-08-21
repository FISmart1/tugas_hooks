import { useState, useMemo } from "react";

function factorial(n) {
  console.log("Hitung faktorial untuk", n);
  if (n <= 0) return 1;
  return n * factorial(n - 1);
}

export function Welcome() {
  const [number, setNumber] = useState(5);

  // Hitung faktorial hanya jika number berubah
  const fact = useMemo(() => factorial(number));

  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>Faktorial Calculator</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <p>Hasil faktorial dari {number} adalah: <b>{fact}</b></p>
    </div>
  );
}
