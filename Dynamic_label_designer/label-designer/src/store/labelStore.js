import { create } from "zustand";
import { nanoid } from "nanoid";

export const useLabelStore = create((set) => ({
  labelSize: { width: 300, height: 200 },
  labelName: "Custom Design",

  elements: [],
  availableVariables: [],
  setAvailableVariables: (vars) => set({ availableVariables: vars }),

  resetAndLoadTemplate: (name, variables) =>
    set({
      elements: [],
      labelName: name,
      availableVariables: variables,
    }),

  showGrid: true, 
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),

  clearCanvas: () => set({ elements: [], availableVariables: [] }),

  selectedElement: null,

  loadTemplate: (templateElements) =>
    set(() => ({
      elements: templateElements.map((el) => ({ ...el, id: nanoid() })),
    })),

  setSelectedElement: (el) => set({ selectedElement: el }),

  setLabelSize: (size) => set({ labelSize: size }),

  setLabelName: (name) => set({ labelName: name }),

  addElement: (el) =>
    set((state) => ({
      elements: [...state.elements, { id: nanoid(), ...el }],
    })),

  updateElement: (id, newData) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, ...newData } : el
      ),
    })),

  updatePosition: (id, x, y) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, x, y } : el
      ),
    })),

  removeElement: (id) =>
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
    })),
}));
