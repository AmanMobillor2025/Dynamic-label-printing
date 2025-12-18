export const labelTemplates = [
  {
    id: "suid_label",
    name: "SUID Label",
    elements: [
      {
        type: "text",
        dataType: "variable",
        variableName: "sku_code",
        label: "SKU :",
        value: "sku001",
        fontSize: 13,
        x: 20,
        y: 10,
      },

      {
        type: "text",
        dataType: "variable",
        variableName: "suid_no",
        label: "SUID. :",
        value: "suid_no",
        fontSize: 13,
        x: 20,
        y: 45,
      },

      {
        type: "text",
        dataType: "variable",
        variableName: "grn_no",
        value: "GRN2611K4",
        fontSize: 13,
        x: 20,
        y: 80,
      },

      {
        type: "text",
        dataType: "variable",
        variableName: "item_code",
        value: "PLSTIC02",
        fontSize: 13,
        x: 20,
        y: 115,
      },

      {
        type: "text",
        dataType: "variable",
        variableName: "item_desc",
        value: "ABS Plastic Pellets",
        fontSize: 13,
        x: 20,
        y: 150,
      },

      {
        type: "text",
        dataType: "variable",
        variableName: "qty",
        value: "10 NOS",
        fontSize: 13,
        x: 20,
        y: 185,
      },
      // {
      //   type: "qr",
      //   dataType: "variable",
      //   variableName: "sku_code",
      //   value: "{sku_code}",
      //   qrSize: 95,
      //   x: 290,
      //   y: 70,
      // },

      {
        type: "text",
        dataType: "variable",
        variableName: "suid_label",
        fontSize: 18,
        x: 295,
        y: 210,
        variant: "footer_badge",
        color: "black",
      },
    ],
  },

  {
    id: "bin_label",
    name: "Bin Label",
    elements: [
      {
        type: "text",
        dataType: "variable",
        variableName: "bin_code",
        value: "bin_code",
        fontSize: 12,
        x: 10,
        y: 10,
      },

      {
        type: "text",
        dataType: "variable",
        variableName: "bin_no",
        value: "bin_no",
        fontSize: 12,
        x: 10,
        y: 45,
      },
      {
        type: "text",
        dataType: "variable",
        variableName: "grn_code",
        fontSize: 12,
        x: 10,
        y: 80,
      },

      {
        type: "text",
        dataType: "variable",
        variableName: "Item_Code",
        fontSize: 12,
        x: 10,
        y: 115,
      },
      {
        type: "text",
        dataType: "variable",
        variableName: "Item_Desc",
        fontSize: 12,
        x: 10,
        y: 150,
      },
      {
        type: "text",
        dataType: "variable",
        variableName: "Qty",
        fontSize: 12,
        x: 10,
        y: 185,
      },

      // {
      //   type: "qr",
      //   dataType: "variable",
      //   variableName: "bin_code",
      //   value: "bin_code",
      //   qrSize: 95,
      //   x: 290,
      //   y: 70,
      // },

      {
        type: "text",
        dataType: "variable",
        variableName: "bin_label",
        fontSize: 18,
        x: 305,
        y: 40,
        variant: "footer_badge",
        color: "black",
      },
    ],
  },

  // {
  //   id: "empty",
  //   name: "Blank Canvas",
  //   elements: [],
  // },
];

