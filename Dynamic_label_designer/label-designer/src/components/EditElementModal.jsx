import { useEffect, useState } from "react";
import { useLabelStore } from "../store/labelStore";

export default function EditElementModal() {
  const { selectedElement, setSelectedElement, updateElement } =
    useLabelStore();

  const [value, setValue] = useState("");
  const [fontSize, setFontSize] = useState(16);
  const [qrSize, setQrSize] = useState(80);
  const [barcodeWidth, setBarcodeWidth] = useState(2);
  const [barcodeHeight, setBarcodeHeight] = useState(60);

  useEffect(() => {
    if (!selectedElement) return;

    setValue(selectedElement.value || "");
    setFontSize(selectedElement.fontSize || 16);
    setQrSize(selectedElement.qrSize || 80);
    setBarcodeWidth(selectedElement.barcodeWidth || 2);
    setBarcodeHeight(selectedElement.barcodeHeight || 60);
  }, [selectedElement]);

  if (!selectedElement) return null;

  function update() {
    updateElement(selectedElement.id, {
      value,
      fontSize,
      qrSize,
      barcodeWidth,
      barcodeHeight,
    });

    setSelectedElement(null);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-lg font-bold mb-4">Edit Element</h2>

        {/* Value */}
        <label className="block mb-2 font-medium">Value</label>
        <input
          className={`border p-2 rounded w-full transition-colors ${
            selectedElement.dataType === "variable"
              ? "bg-gray-200 text-gray-500 cursor-not-allowed border-gray-300"
              : "bg-white text-black border-gray-300 focus:border-blue-500"
          }`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={selectedElement.dataType === "variable"}
        />

        {/* TEXT CONTROLS */}
        {selectedElement.type === "text" && (
          <>
            <label className="block mt-4 mb-2 font-medium">
              Font Size: {fontSize}px
            </label>
            <input
              type="range"
              min="10"
              max="60"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full"
            />
          </>
        )}

        {/* QR CONTROLS */}
        {selectedElement.type === "qr" && (
          <>
            <label className="block mt-4 mb-2 font-medium">
              QR Size: {qrSize}px
            </label>
            <input
              type="range"
              min="40"
              max="200"
              value={qrSize}
              onChange={(e) => setQrSize(Number(e.target.value))}
              className="w-full"
            />
          </>
        )}

        {/* BARCODE CONTROLS */}
        {selectedElement.type === "barcode" && (
          <>
            <label className="block mt-4 mb-2 font-medium">
              Bar Width: {barcodeWidth}
            </label>
            <input
              type="range"
              min="1"
              max="6"
              value={barcodeWidth}
              onChange={(e) => setBarcodeWidth(Number(e.target.value))}
              className="w-full"
            />

            <label className="block mt-4 mb-2 font-medium">
              Bar Height: {barcodeHeight}px
            </label>
            <input
              type="range"
              min="20"
              max="200"
              value={barcodeHeight}
              onChange={(e) => setBarcodeHeight(Number(e.target.value))}
              className="w-full"
            />
          </>
        )}

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => setSelectedElement(null)}
            className="px-4 py-2"
          >
            Cancel
          </button>

          <button
            onClick={update}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
