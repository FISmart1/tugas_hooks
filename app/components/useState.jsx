import { useState } from "react";
export function UseState() {
  const [jumlah, setJumlah] = useState(0);

  const tambah = () => {
    setJumlah(jumlah + 1);
  };

  const kurang = () => {
    setJumlah(jumlah - 1);
  };

  return (
    <>
      <div className="welcome">
        <p>Jumlah: {jumlah}</p>
        <button onClick={tambah}>Tambah</button>
        <button onClick={kurang}>Kurang</button>
      </div>

    </>
    );
  
}
export default UseState;