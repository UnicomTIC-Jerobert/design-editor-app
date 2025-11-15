import { useSelector } from 'react-redux';
import { Stage, Layer, Text } from 'react-konva';
import { selectElements } from '../editorSlice';

// A4 dimensions in pixels at 72 DPI
const A4_WIDTH = 595;
const A4_HEIGHT = 842;

const CanvasArea = () => {
  // Get the elements array from the Redux store
  const elements = useSelector(selectElements);

  return (
    // This outer div is for centering the canvas "page"
    <div className="w-full h-full flex items-center justify-center">
      <div className="bg-white shadow-lg">
        <Stage width={A4_WIDTH} height={A4_HEIGHT}>
          <Layer>
            {/* Map over the elements and render the correct Konva component */}
            {elements.map((element) => {
              if (element.type === 'text') {
                return <Text key={element.id} {...element} />;
              }
              // Add other element types here later (e.g., Image, Rect)
              return null;
            })}
          </Layer>
        </Stage>
      </div>
    </div>
  );
};

export default CanvasArea;