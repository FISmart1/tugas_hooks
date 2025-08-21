import { useState, useLayoutEffect } from "react";

export function Welcome() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    let rafId = null;

    const update = () => {
      // Baca posisi scroll saat ini
      setPos({
        x: window.scrollX,
        y: window.scrollY,
      });
      rafId = null;
    };

    const onScroll = () => {
      // Throttle pakai requestAnimationFrame biar hemat
      if (rafId == null) {
        rafId = requestAnimationFrame(update);
      }
    };

    // Set initial value & pasang listener
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Bersihkan saat unmount
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div style={{ minHeight: "200vh", padding: 24 }}>
      <h2>Scroll ke bawah/kanan untuk lihat posisi</h2>

      {/* Badge posisi, fixed di pojok */}
      <div
        style={{
          position: "fixed",
          right: 16,
          bottom: 16,
          padding: "8px 12px",
          borderRadius: 12,
          boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
          background: "white",
          fontFamily: "monospace",
        }}
      >
        scrollX: {Math.round(pos.x)} px<br />
        scrollY: {Math.round(pos.y)} px
      </div>
    </div>
  );
}
