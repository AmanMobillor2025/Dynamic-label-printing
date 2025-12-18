import { useLabelStore } from "../store/labelStore";

const presets = [
  { w: 200, h: 100, label: `2" x 1"` },
  { w: 300, h: 200, label: `3" x 2"` },
  { w: 400, h: 200, label: `4" x 2"` },
  { w: 400, h: 300, label: `4" x 3"` },
];

export default function LabelSizeSelector() {
  const setLabelSize = useLabelStore((s) => s.setLabelSize);

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Select Label Size</h2>

      <div className="grid grid-cols-2 gap-4">
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => setLabelSize({ width: p.w, height: p.h })}
            className="border p-4 rounded-lg hover:border-blue-500"
          >
            <div className="font-bold">{p.label}</div>
            <div className="text-sm text-gray-500">
              {p.w}px × {p.h}px
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
