import { useRef, useState } from "react";

export default function DraggableWrapper({ id, x, y, onStop, children }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x, y });
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    dragging.current = true;
    offset.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    };
    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
  };

  const handlePointerMove = (e) => {
    if (!dragging.current) return;
    const newX = e.clientX - offset.current.x;
    const newY = e.clientY - offset.current.y;
    setPos({ x: newX, y: newY });
  };

  const handlePointerUp = () => {
    dragging.current = false;
    document.removeEventListener("pointermove", handlePointerMove);
    document.removeEventListener("pointerup", handlePointerUp);
    onStop(id, pos.x, pos.y);
  };

  return (
    <div
      ref={ref}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        position: "absolute",
        cursor: "grab",
      }}
      onPointerDown={handlePointerDown}
    >
      {children}
    </div>
  );
}
