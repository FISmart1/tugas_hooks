import { useRef, useImperativeHandle, forwardRef } from "react";

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  // Expose method ke parent
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    clear: () => {
      inputRef.current.value = "";
    }
  }));

  return <input ref={inputRef} {...props} />;
});

export function Welcome() {
  const inputRef = useRef();

  return (
    <div style={{ padding: 20 }}>
      <h2>useImperativeHandle Example</h2>
      
      <CustomInput ref={inputRef} placeholder="Ketik sesuatu..." />
      <br /><br />

      <button onClick={() => inputRef.current.focus()}>
        Fokuskan Input
      </button>
      <button onClick={() => inputRef.current.clear()}>
        Hapus Teks
      </button>
    </div>
  );
}
