import { useDispatch } from 'react-redux';
import { addElement } from '../editorSlice';
import type { ShapeElement, TextElement } from '../editorSlice';
import TextIcon from '../../../assets/icons/TextIcon';
import SquareIcon from '../../../assets/icons/SquareIcon';
import { useRef, useState } from 'react';
import { useOnClickOutside } from '../../../hooks/useOnClickOutside';
import ImageIcon from '../../../assets/icons/ImageIcon';
import ImageFlyout from './ImageFlyout';

type ActiveFlyout = 'text' | 'shapes' | 'images' | null; // Add 'images'

const LeftToolbar = () => {
    const dispatch = useDispatch();
    const [activeFlyout, setActiveFlyout] = useState<ActiveFlyout>(null);
    const toolbarRef = useRef<HTMLDivElement>(null);

    // Close flyout when clicking outside
    useOnClickOutside(toolbarRef, () => setActiveFlyout(null));

    const handleToolbarClick = (flyout: ActiveFlyout) => {
        console.log('handleToolbarClick');
        setActiveFlyout(prev => (prev === flyout ? null : flyout));
    };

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
        setActiveFlyout(null); // Close flyout after adding element
    };

    return (
        <div ref={toolbarRef} className="relative">
            <aside className="w-20 bg-white border-r border-gray-300 h-full p-2 flex flex-col items-center space-y-4">
                <button
                    onClick={handleAddText}
                    className="flex flex-col items-center p-2 rounded-lg hover:bg-gray-200 transition-colors"
                    title="Add Text"
                >
                    <TextIcon className="w-8 h-8 text-gray-700" />
                    <span className="text-xs mt-1">Text</span>
                </button>

                <button
                    onClick={() => handleToolbarClick('shapes')}
                    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeFlyout === 'shapes' ? 'bg-gray-200' : 'hover:bg-gray-200'
                        }`}
                    title="Add Shape"
                >
                    <SquareIcon className="w-8 h-8 text-gray-700" />
                    <span className="text-xs mt-1">Shapes</span>
                </button>

                {/* Image Button (flyout toggle) */}
                <button
                    onClick={() => handleToolbarClick('images')}
                    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${activeFlyout === 'images' ? 'bg-gray-200' : 'hover:bg-gray-200'
                        }`}
                    title="Add Image"
                >
                    <ImageIcon className="w-8 h-8 text-gray-700" />
                    <span className="text-xs mt-1">Images</span>
                </button>
            </aside>

            {/* Shapes Flyout Panel */}
            {activeFlyout === 'shapes' && (
                <div className="absolute left-full top-0 ml-2 w-60 bg-white rounded-lg shadow-lg border border-gray-200 p-2">
                    <h4 className="font-semibold text-gray-800 px-2 pb-2">Shapes</h4>
                    <div className="grid grid-cols-3 gap-2">
                        <button
                            onClick={handleAddRectangle}
                            className="flex flex-col items-center justify-center p-2 rounded-md hover:bg-gray-100"
                        >
                            <div className="w-10 h-10 bg-gray-300 border border-gray-400"></div>
                            <span className="text-xs mt-1">Rectangle</span>
                        </button>
                        {/* We will add Circle, Line, etc. here later */}
                    </div>
                </div>
            )}

            {/* Image Flyout Panel */}
            {activeFlyout === 'images' && <ImageFlyout onClose={() => setActiveFlyout(null)} />}

        </div>
    );
};

export default LeftToolbar;