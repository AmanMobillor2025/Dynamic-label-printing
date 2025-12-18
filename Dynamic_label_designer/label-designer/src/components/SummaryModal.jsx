// import { useLabelStore } from "../store/labelStore";

// export default function SummaryModal({ isOpen, onClose }) {
//   // const { elements } = useLabelStore();
//   const { elements, labelSize, labelName } = useLabelStore();

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
//       <div className="bg-white w-[500px] p-6 rounded-2xl shadow-xl max-h-[80vh] overflow-y-auto">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-bold">Label Summary</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-500 text-xl hover:text-red-500"
//           >
//             ×
//           </button>
//         </div>

//         <p className="mb-4 text-gray-600">
//           Below are the details of all elements placed on the canvas:
//         </p>

//         <div className="flex gap-4 mb-6">
//           <div className="flex-1 border rounded-lg p-4 bg-blue-50">
//             <p className="text-gray-700 font-semibold mb-1">Label Size</p>
//             <p className="font-bold text-sm text-blue-800">
//               {labelSize.width}px × {labelSize.height}px
//             </p>
//           </div>

//           <div className="flex-1 border rounded-lg p-4 bg-purple-50">
//             <p className="text-gray-700 mb-1">Label Type</p>
//             <p className="font-bold text-lg text-purple-800 text-sm">{labelName}</p>
//           </div>
//         </div>

//         <div className="flex flex-col gap-3">
//           {elements.map((el, index) => (
//             <div
//               key={el.id}
//               className="border rounded-lg p-4 bg-gray-50 hover:shadow-md transition-shadow"
//             >
//               <p className="font-semibold text-gray-700 mb-2 border-b pb-2">
//                 {index + 1}. {el.type.toUpperCase()} Element
//               </p>

//               <div className="text-sm text-gray-600 space-y-1">
//                 <p>
//                   <span className="font-semibold">Position:</span> (x: {el.x},
//                   y: {el.y})
//                 </p>
//                 {el.dataType === "static" ? (
//                   <p>
//                     <span className="font-semibold">Value:</span> {el.value}
//                   </p>
//                 ) : (
//                   <p>
//                     <span className="font-semibold">Variable:</span>{" "}
//                     {el.variableName}
//                   </p>
//                 )}

//                 {el.type === "text" && (
//                   <p>
//                     <span className="font-semibold">Font Size:</span>{" "}
//                     {el.fontSize}px
//                   </p>
//                 )}
//                 {el.type === "qr" && (
//                   <p>
//                     <span className="font-semibold">QR Size:</span> {el.qrSize}
//                     px
//                   </p>
//                 )}
//                 {el.type === "barcode" && (
//                   <p>
//                     <span className="font-semibold">Dimensions:</span>{" "}
//                     {el.barcodeWidth} x {el.barcodeHeight}
//                   </p>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-end mt-4">
//           <button
//             onClick={onClose}
//             className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useLabelStore } from "../store/labelStore";
import { toast } from "react-toastify";

export default function SummaryModal({ isOpen, onClose }) {
  const { elements, labelSize, labelName } = useLabelStore();

  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleFinalSubmit = async () => {
    const payload = {
      label: {
        // type: "sticker",
        type: labelName,
        unit: "mm",
        width: labelSize.width,
        height: labelSize.height,
        dpi: 203,
      },
      elements: elements.map((el) => {
        const cleanItem = {
          type: el.type,
          dataType: el.dataType,
          variableName: el.value,
          x: el.x,
          y: el.y,
        };

        if (el.type === "text") cleanItem.fontSize = el.fontSize;
        if (el.type === "qr") cleanItem.qrSize = el.qrSize;
        if (el.type === "barcode") {
          cleanItem.barcodeHeight = el.barcodeHeight;
        }

        return cleanItem;
      }),
    };

    // console.log("Sending Payload:", payload);
    setLoading(true);

    try {
      const response = await fetch(
        "https://swms.mobillor.net/api/api/generate-zpl",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      // const data = await response.json();
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "label.zpl";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      toast.success("ZPL File Generated Successfully"); 
      onClose();  

      // if (response.ok) {
      //   console.log(" API Success:", data);
      // } else {
      //   alert("Failed to submit. Check console for details.");
      // }

      // } catch (error) {
      // } finally {
      //   setLoading(false);
    } catch (error) {
      // console.error("API Error:", error);
      // alert("An error occurred while submitting. Please try again.");
      toast.error("Error: Failed to generate ZPL file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-[500px] p-6 rounded-2xl shadow-xl max-h-[80vh] overflow-y-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Label Summary</h2>
          <button
            onClick={onClose}
            className="text-gray-500 text-xl hover:text-red-500"
            disabled={loading}
          >
            ×
          </button>
        </div>

        <p className="mb-4 text-gray-600">
          Review details before generating ZPL:
        </p>

        {/* INFO BOXES */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 border rounded-lg p-4 bg-blue-50">
            <p className="text-gray-700 font-semibold mb-1">Label Size</p>
            <p className="font-bold text-sm text-blue-800">
              {labelSize.width} × {labelSize.height}
            </p>
          </div>

          <div className="flex-1 border rounded-lg p-4 bg-purple-50">
            <p className="text-gray-700 mb-1">Label Type</p>
            <p className="font-bold text-purple-800 text-sm">
              {labelName}
            </p>
          </div>
        </div>

        {/* ELEMENTS LIST */}
        <div className="flex flex-col gap-3">
          {elements.map((el, index) => (
            <div
              key={el.id}
              className="border rounded-lg p-4 bg-gray-50 hover:shadow-md transition-shadow"
            >
              <p className="font-semibold text-gray-700 mb-2 border-b pb-2">
                {index + 1}. {el.type.toUpperCase()} Element
              </p>
              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  Position: (x: {el.x}, y: {el.y})
                </p>
                <p>Value: {el.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER BUTTONS */}
        <div className="flex justify-between mt-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-400"
          >
            Close
          </button>

          <button
            onClick={handleFinalSubmit}
            disabled={loading}
            className={`px-6 py-2 text-white rounded-xl font-semibold flex items-center gap-2 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "submitting..." : "submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
