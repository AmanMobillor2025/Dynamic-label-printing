import { useEffect, useRef } from "react";
import { useLabelStore } from "../store/labelStore";
import * as htmlToImage from "html-to-image";
import QRCode from "react-qr-code";
import JsBarcode from "jsbarcode";

export default function PreviewModal({ isOpen, onClose }) {
  const { labelSize, elements } = useLabelStore();
  const previewRef = useRef();

  useEffect(() => {
    if (!isOpen) return;

    elements.forEach((el) => {
      if (el.type === "barcode") {
        const svg = document.getElementById("preview-barcode-" + el.id);
        if (svg) {
          JsBarcode(svg, el.value || "", {
            format: "CODE128",
            width: el.barcodeWidth || 2,
            height: el.barcodeHeight || 60,
            displayValue: false,
          });
        }
      }
    });
  }, [isOpen, elements]);

  const handleDownload = () => {
    if (!previewRef.current) return;

    htmlToImage.toPng(previewRef.current).then((dataUrl) => {
      const link = document.createElement("a");
      link.download = "label.png";
      link.href = dataUrl;
      link.click();
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg min-w-[500px]">

        <h2 className="text-lg font-bold mb-4">Label Preview</h2>

        <div
          ref={previewRef}
          style={{
            width: labelSize.width,
            height: labelSize.height,
          }}
          className="border bg-white relative overflow-hidden mx-auto"
        >
          {elements.map((el) => (
            <div
              key={el.id}
              className="absolute"
              style={{
                top: el.y,    
                left: el.x,   
              }}
            >
              <div className="p-1 bg-white rounded inline-block">
                {renderPreviewElement(el)}
              </div>
            </div>
          ))}
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-4 flex gap-4">
          <button
            onClick={handleDownload}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Download PNG
          </button>

          <button onClick={onClose} className="px-4 py-2 text-gray-600">
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

function renderPreviewElement(el) {
  if (el.type === "text") {
    return <span style={{ fontSize: el.fontSize }}>{el.value}</span>;
  }

  if (el.type === "qr") {
    return <QRCode value={el.value || ""} size={el.qrSize} />;
  }

  if (el.type === "barcode") {
    return <svg id={`preview-barcode-${el.id}`}></svg>;
  }

  return null;
}
