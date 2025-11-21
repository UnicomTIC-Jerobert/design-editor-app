import React from 'react';
import { Stage, Layer, Text, Rect, Image as KonvaImage } from 'react-konva';
import { type CanvasElement } from '../editor/editorSlice';
import { useImage } from '../../hooks/useImage'; // We reuse our handy hook!

// A4 dimensions for consistency
const A4_WIDTH = 595;
const A4_HEIGHT = 842;

// The ImageComponent from CanvasArea.tsx is useful here too
const ImageComponent = ({ element }: { element: any }) => {
  const image = useImage(element.src);
  return <KonvaImage image={image} {...element} />;
};

interface PreviewCanvasProps {
  elements: CanvasElement[];
  dataRow: Record<string, string>; // The data for the currently selected recipient
}

const PreviewCanvas = ({ elements, dataRow }: PreviewCanvasProps) => {
  return (
    <Stage width={A4_WIDTH} height={A4_HEIGHT}>
      <Layer>
        {elements.map((element) => {
          // The core "merge" logic happens here
          if (element.type === 'text') {
            const displayText =
              element.isPlaceholder && dataRow[element.placeholderKey]
                ? dataRow[element.placeholderKey] // Use data from the row
                : element.isPlaceholder
                ? `{{${element.placeholderKey}}}` // Fallback if no data
                : element.text; // Static text
            return <Text key={element.id} {...element} text={displayText} />;
          }

          if (element.type === 'shape') {
            return <Rect key={element.id} {...element} />;
          }

          if (element.type === 'image') {
            // In a real app, you'd merge image URLs here too
            // For now, we just display the template's static/placeholder image
            return <ImageComponent key={element.id} element={element} />;
          }

          return null;
        })}
      </Layer>
    </Stage>
  );
};

export default PreviewCanvas;