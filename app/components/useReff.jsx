import { useRef, useEffect } from "react";

export function Welcome() {
  const inputRef = useRef(null); // bikin ref

  useEffect(() => {
    inputRef.current.focus(); // fokus otomatis ke input saat component mount
  }, []);

  return (
    <div>
      <h2>Form Login</h2>
      <input ref={inputRef} type="text" placeholder="Ketik username..." />
    </div>
  );
}
