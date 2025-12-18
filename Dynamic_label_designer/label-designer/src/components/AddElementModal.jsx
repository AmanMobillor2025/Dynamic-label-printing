import { useState } from "react";
import { useLabelStore } from "../store/labelStore";

export default function AddElementModal({ isOpen, onClose }) {
  
  const availableVariables = useLabelStore((s) => s.availableVariables);
  const { addElement } = useLabelStore();

  const [type, setType] = useState("text");
  const [dataType, setDataType] = useState("static");

  const [value, setValue] = useState("");
  const [variableName, setVariableName] = useState("");

  const [fontSize, setFontSize] = useState(16);
  const [qrSize, setQrSize] = useState(80);
  const [barcodeWidth, setBarcodeWidth] = useState(2);
  const [barcodeHeight, setBarcodeHeight] = useState(60);

  if (!isOpen) return null; 

  const add = () => {
    let finalValue = value;

    if (dataType === "variable") {
      finalValue = `{${variableName}}`;  
    }

    addElement({
      type,
      dataType,
      value: finalValue,         
      variableName,
      fontSize,
      qrSize,
      barcodeWidth,
      barcodeHeight,
      x: 20,
      y: 20,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-[420px]">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add Element</h2>
          <button onClick={onClose} className="text-gray-500 text-xl">×</button>
        </div>

        {/* Element Type */}
        <p className="font-medium mb-2">Element Type</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            className={`p-4 border rounded-xl ${
              type === "text" ? "bg-blue-50 border-blue-500" : ""
            }`}
            onClick={() => setType("text")}
          >
            <div className="text-xl mb-1">T</div>
            <p>Text</p>
          </button>

          <button
            className={`p-4 border rounded-xl ${
              type === "qr" ? "bg-blue-50 border-blue-500" : ""
            }`}
            onClick={() => setType("qr")}
          >
            <div className="text-xl mb-1">🔳</div>
            <p>QR Code</p>
          </button>

          <button
            className={`p-4 border rounded-xl ${
              type === "barcode" ? "bg-blue-50 border-blue-500" : ""
            }`}
            onClick={() => setType("barcode")}
          >
            <div className="text-xl mb-1">|||</div>
            <p>Barcode</p>
          </button>
        </div>

        {/* Data Type */}
        <p className="font-medium mb-2">Data Type</p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            className={`p-3 border rounded-xl ${
              dataType === "static" ? "bg-blue-50 border-blue-500" : ""
            }`}
            onClick={() => setDataType("static")}
          >
            Static Data
          </button>

          <button
            className={`p-3 border rounded-xl ${
              dataType === "variable" ? "bg-blue-50 border-blue-500" : ""
            }`}
            onClick={() => setDataType("variable")}
          >
            Variable
          </button>
        </div>

        {/* Static Input */}
        {dataType === "static" && (
          <>
            <label className="text-sm">Value</label>
            <input
              className="border p-2 rounded w-full mb-4"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter text"
            />
          </>
        )}

        {/* Variable Input */}
        {dataType === "variable" && (
          <>
            <label className="text-sm">Select Variable</label>
            {availableVariables && availableVariables.length > 0 ? (
              <select
                className="border p-2 rounded w-full mb-4 bg-white"
                value={variableName}
                onChange={(e) => setVariableName(e.target.value)}
              >
                <option value="">-- Choose Variable --</option>
                {availableVariables.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            ) : (
              <div className="mb-4 text-red-500 text-sm border border-red-200 bg-red-50 p-2 rounded">
                ⚠️ No variables found. Please select a Label Source from the main screen first.
              </div>
            )}
            <p className="text-xs text-gray-500">
              Appears as {'{'}{variableName || "variable"}{'}'}
            </p>
          </>
        )}

        {/* Controls */}
        {type === "text" && (
          <>
            <label className="mt-4 block">Font Size: {fontSize}px</label>
            <input
              type="range"
              min="10"
              max="60"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
            />
          </>
        )}

        {type === "qr" && (
          <>
            <label className="mt-4 block">QR Size: {qrSize}px</label>
            <input
              type="range"
              min="40"
              max="200"
              value={qrSize}
              onChange={(e) => setQrSize(Number(e.target.value))}
            />
          </>
        )}

        {type === "barcode" && (
          <>
            <label className="mt-4 block">Bar Width: {barcodeWidth}</label>
            <input
              type="range"
              min="1"
              max="6"
              value={barcodeWidth}
              onChange={(e) => setBarcodeWidth(Number(e.target.value))}
            />

            <label className="mt-4 block">Bar Height: {barcodeHeight}px</label>
            <input
              type="range"
              min="20"
              max="200"
              value={barcodeHeight}
              onChange={(e) => setBarcodeHeight(Number(e.target.value))}
            />
          </>
        )}

        <div className="flex justify-end mt-6 gap-3">
          <button onClick={onClose} className="px-4 py-2">Cancel</button>

          <button
            onClick={add}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl"
            disabled={dataType === "variable" && !variableName}
          >
            Add
          </button>
        </div>

      </div>
    </div>
  );
}