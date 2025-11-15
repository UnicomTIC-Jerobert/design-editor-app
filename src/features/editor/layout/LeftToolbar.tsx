import { useDispatch } from 'react-redux';
import { addElement } from '../editorSlice';
import type { TextElement } from '../editorSlice';
import TextIcon from '../../../assets/icons/TextIcon';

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
            {/* We will add buttons for Image and Shapes here later */}
        </aside>
    );
};

export default LeftToolbar;