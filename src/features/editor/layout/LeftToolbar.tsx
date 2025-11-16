import { useDispatch } from 'react-redux';
import { addElement } from '../editorSlice';
import type { ShapeElement, TextElement } from '../editorSlice';
import TextIcon from '../../../assets/icons/TextIcon';
import SquareIcon from '../../../assets/icons/SquareIcon';

const LeftToolbar = () => {
    const dispatch = useDispatch();

    const handleAddText = () => {
        // Define the properties of the default text element
        const defaultTextElement: Omit<TextElement, 'id'> = {
            type: 'text',
            text: 'Heading !!!',
            x: 350,
            y: 250,
            width: 250,
            height: 70,
            rotation: 0,
            fontSize: 48,
            fontFamily: 'Arial',
            fill: '#961b1bff',
        };
        dispatch(addElement(defaultTextElement));
    };

    const handleAddRectangle = () => {
        // Define the properties of the default rectangle element
        const defaultRectElement: Omit<ShapeElement, 'id' | 'isVisible' | 'isLocked'> = {
            type: 'shape',
            shapeType: 'rect',
            x: 200,
            y: 200,
            width: 100,
            height: 100,
            rotation: 0,
            fill: '#cccccc',
            stroke: '#000000',
            strokeWidth: 1,
        };
        dispatch(addElement(defaultRectElement));
    };

    return (
        <aside className="w-20 bg-white border-r border-gray-300 p-2 flex flex-col items-center space-y-4">
            <button
                onClick={handleAddText}
                className="flex flex-col items-center p-2 rounded-lg hover:bg-gray-200 transition-colors"
                title="Add Text"
            >
                <TextIcon className="w-8 h-8 text-gray-700" />
                <span className="text-xs mt-1">Text</span>
            </button>

            <button
                onClick={handleAddRectangle}
                className="flex flex-col items-center p-2 rounded-lg hover:bg-gray-200 transition-colors"
                title="Add Rectangle"
            >
                <SquareIcon className="w-8 h-8 text-gray-700" />
                <span className="text-xs mt-1">Shape</span>
            </button>
        </aside>
    );
};

export default LeftToolbar;