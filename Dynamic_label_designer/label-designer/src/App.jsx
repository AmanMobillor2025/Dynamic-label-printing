import { useState } from "react";
import LabelCanvas from "./components/LabelCanvas";
import AddElementModal from "./components/AddElementModal";
import PreviewModal from "./components/PreviewModal";
import EditElementModal from "./components/EditElementModal";
import LabelDesignerUI from "./components/LabelDesignerUI";
import SummaryModal from "./components/SummaryModal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [addOpen, setAddOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      {/* Label size selector */}
      <LabelDesignerUI />

      <div className="max-w-3xl mx-auto mt-6 flex gap-6">
        <div className="flex-1">
          <LabelCanvas />
        </div>

        <div className="flex flex-col gap-4 justify-center">
          {/* ADD ELEMENT */}
          <button
            onClick={() => setAddOpen(true)}
            className="px-5 py-2 bg-blue-600 text-white rounded-full w-44 hover:bg-blue-700 transition"
          >
            Add Element
          </button>

          {/* PREVIEW */}
          <button
            onClick={() => setPreviewOpen(true)}
            className="px-5 py-2 bg-green-600 text-white rounded-full w-44 hover:bg-green-700 transition"
          >
            Preview Label
          </button>

          {/* SUBMIT (below preview) */}
          <button
            onClick={() => setSummaryOpen(true)}
            className="px-5 py-2 bg-purple-600 text-white rounded-full w-44 hover:bg-purple-700 transition"
          >
            Submit
          </button>
        </div>
      </div>

      {/* MODALS */}
      <AddElementModal isOpen={addOpen} onClose={() => setAddOpen(false)} />

      <PreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />

      <SummaryModal
        isOpen={summaryOpen}
        onClose={() => setSummaryOpen(false)}
      />

      <EditElementModal />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
    
  );
}
