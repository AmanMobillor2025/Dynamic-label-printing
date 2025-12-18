
import { useState } from "react";
import { useLabelStore } from "../store/labelStore";
import { Ruler } from "lucide-react";
import { labelTemplates } from "../store/data/labelTemplates";
import { Grid3X3 } from "lucide-react";

export default function LabelDesignerUI() {
  const setLabelSize = useLabelStore((s) => s.setLabelSize);
  const setLabelName = useLabelStore((s) => s.setLabelName);
  const setAvailableVariables = useLabelStore((s) => s.setAvailableVariables);

  const resetAndLoadTemplate = useLabelStore((s) => s.resetAndLoadTemplate);
  const clearCanvas = useLabelStore((s) => s.clearCanvas);

 

  const presets = [
    { name: `2" × 1"`, w: 200, h: 100 },
    { name: `3" × 2"`, w: 300, h: 200 },
    { name: `4" × 2"`, w: 400, h: 200 },
    { name: `4" × 3"`, w: 400, h: 300 },
  ];

  const [custom, setCustom] = useState({ width: 300, height: 200 });

  function applyCustom() {
    setLabelSize({
      width: Number(custom.width),
      height: Number(custom.height),
    });
    // setLabelName("Custom Size Label");
  }

  function handleTemplateChange(e) {
    const templateId = e.target.value;
    const selectedTemplate = labelTemplates.find((t) => t.id === templateId);

    if (selectedTemplate) {
      const vars = selectedTemplate.elements
        .filter((el) => el.dataType === "variable" && el.variableName)
        .map((el) => el.variableName);

      const uniqueVars = [...new Set(vars)];
      resetAndLoadTemplate(selectedTemplate.name, uniqueVars);

    } else {
      clearCanvas();
    }
  }

  return (
    <div className="flex justify-center w-full mt-10">
      <div className="bg-white w-[70%] shadow-lg rounded-xl p-10">
        {/* HEADER & DROPDOWN SECTION */}
        <div className="flex justify-between items-start mb-6">
          {/* Title & Icon */}
          <div className="flex items-center gap-3">
            <Ruler className="text-blue-600" size={30} />
            <div>
              <h1 className="text-2xl font-bold">Label Designer</h1>
              <p className="text-gray-500 text-sm">
                Create custom labels with text, QR codes, and barcodes
              </p>
            </div>
          </div>

          <div className="w-64">
            <label className="font-medium text-sm text-gray-700 block mb-1">
              Select Variable Source
            </label>
            <select
              onChange={handleTemplateChange}
              className="w-full border border-gray-300 rounded-lg p-3 bg-white cursor-pointer hover:border-blue-500 h-[50px]"
            >
              <option value="">-- Choose Label Source --</option>
              {labelTemplates &&
                labelTemplates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* SECTION TITLE */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-blue-600">📏</span>
          <h2 className="text-lg font-semibold">Select Label Size</h2>
        </div>

        {/* PRESET GRID */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          {presets.map((p) => (
            <button
              key={p.name}
              onClick={() => setLabelSize({ width: p.w, height: p.h })}
              className="border rounded-xl p-6 hover:border-blue-500 text-center transition cursor-pointer"
            >
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-gray-500 text-sm mt-1">
                {p.w}px × {p.h}px
              </p>
            </button>
          ))}
        </div>

        {/* SEPARATOR */}
        <hr className="my-6" />

        {/* CUSTOM SIZE */}
        <h2 className="text-lg font-semibold mb-3">Custom Size</h2>

        <div className="flex w-full ">
          <div className="flex w-full items-end justify-evenly">
            <div className="">
              <label className="font-medium text-sm block mb-1">
                Width (px)
              </label>
              <input
                type="number"
                className=" border rounded-lg p-3 w-full"
                value={custom.width}
                onChange={(e) =>
                  setCustom({ ...custom, width: e.target.value })
                }
              />
            </div>

            <div>
              <label className="font-medium text-sm block mb-1">
                Height (px)
              </label>
              <input
                type="number"
                className="  border rounded-lg p-3 w-full"
                value={custom.height}
                onChange={(e) =>
                  setCustom({ ...custom, height: e.target.value })
                }
              />
            </div>

            <button
              onClick={applyCustom}
              className="bg-blue-600 text-white rounded-lg px-4 py-3 hover:bg-blue-700 transition h-[50px]"
            >
              Set Size
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
