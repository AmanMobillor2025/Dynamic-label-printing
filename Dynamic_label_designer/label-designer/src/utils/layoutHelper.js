export function applyAutoLayout(elements, labelSize) {
  
  let currentY = 20;    
  const startX = 20;   
  const lineGap = 35;  

  const canvasW = labelSize.width;
  const canvasH = labelSize.height;

  return elements.map((el) => {
    
    if (el.type === "qr") {
      return {
        ...el,
        x: canvasW - el.qrSize - 13, 
        y: 40 
      };
    }

    if (el.variant === "footer_badge") {
      return {
        ...el,
        x: canvasW - 95,      
        y: canvasH - 40        
      };
    }

    if (el.type === "text") {
      const pos = {
        ...el,
        x: startX,
        y: currentY
      };
      
      currentY += lineGap; 
      return pos;
    }

    return el;
  });
}