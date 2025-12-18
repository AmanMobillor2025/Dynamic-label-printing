import Draggable from "react-draggable";
import QRCode from "react-qr-code";
import JsBarcode from "jsbarcode";
import { useEffect, useRef } from "react";
import { useLabelStore } from "../store/labelStore";
import { Grid3X3 } from "lucide-react";

export default function LabelCanvas() {
  const {
    labelSize,
    elements,
    updatePosition,
    removeElement,
    setSelectedElement,
  } = useLabelStore();

  const showGrid = useLabelStore((s) => s.showGrid);
  const toggleGrid = useLabelStore((s) => s.toggleGrid);

  return (
    <div className="p-5 bg-white w-f rounded-lg shadow mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Label Canvas</h2>
        <button
          onClick={toggleGrid}
          className={`flex items-center justify-center p-2 rounded-lg  transition ${
            showGrid
              ? "bg-blue-100 text-blue-700 border-blue-300"
              : "bg-gray-50 text-gray-600 border-gray-300 hover:bg-gray-100"
          }`}
          title="Toggle Grid"
        >
          <Grid3X3 size={20} />
        </button>
      </div>

      <div
        id="labelCanvas"
        style={{
          width: labelSize.width,
          height: labelSize.height,
          backgroundImage: showGrid
            ? `linear-gradient(#e5e7eb 1px, transparent 1px), 
               linear-gradient(90deg, #e5e7eb 1px, transparent 1px)`
            : "none",
          backgroundSize: "20px 20px",
        }}
        className="border mt-4 relative bg-gray-50 overflow-hidden"
      >
        {elements.map((el) => (
          <Draggable
            key={el.id}
            position={{ x: el.x, y: el.y }}
            onStop={(e, data) => updatePosition(el.id, data.x, data.y)}
          >
            <div
              className="absolute group"
              onDoubleClick={() => setSelectedElement(el)}
            >
              {/* DELETE BUTTON */}
              <button
                onClick={() => removeElement(el.id)}
                className="
                  absolute -top-3 -right-3
                  bg-red-600 text-white rounded-full w-6 h-6
                  text-xs flex items-center justify-center
                  opacity-0 group-hover:opacity-100
                "
              >
                ✕
              </button>

              {/* ELEMENT BOX */}
              <div className="p-1 bg-white border border-blue-500 rounded inline-block">
                {renderCanvasElement(el)}
              </div>
            </div>
          </Draggable>
        ))}
      </div>
    </div>
  );
}

/* ---------- RENDER ELEMENT ---------- */
function renderCanvasElement(el) {
  if (el.type === "text") {
    return <span style={{ fontSize: el.fontSize }}>{el.value}</span>;
  }

  if (el.type === "qr") {
    return <QRCode value={el.value} size={el.qrSize} />;
  }

  if (el.type === "barcode") {
    return (
      <Barcode
        value={el.value}
        width={el.barcodeWidth}
        height={el.barcodeHeight}
      />
    );
  }

  return null;
}

/* ---------- BARCODE COMPONENT ---------- */
function Barcode({ value, width, height }) {
  const ref = useRef();

  useEffect(() => {
    if (ref.current) {
      JsBarcode(ref.current, value, {
        format: "CODE128",
        width: width,
        height: height,
        displayValue: false,
      });
    }
  }, [value, width, height]);

  return <svg ref={ref}></svg>;
}
