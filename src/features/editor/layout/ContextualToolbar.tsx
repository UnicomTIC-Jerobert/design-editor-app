import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../../app/store';
import { updateElement } from '../editorSlice';
import type { TextElement } from '../editorSlice';

const ContextualToolbar = () => {
    const dispatch = useDispatch();

    // Get all elements and the ID of the selected one
    const { elements, selectedElementId } = useSelector((state: RootState) => state.editor);

    if (!selectedElementId) {
        return null; // Don't render anything if nothing is selected
    }

    // Find the full element object from the ID
    const selectedElement = elements.find(el => el.id === selectedElementId) as TextElement | undefined;

    // We only want to show this for text elements for now
    if (!selectedElement || selectedElement.type !== 'text') {
        return null;
    }

    // Helper function to dispatch updates
    const handleUpdate = (changes: Partial<TextElement>) => {
        dispatch(updateElement({ id: selectedElementId, changes }));
    };

    return (
        <div
            className="absolute flex items-center bg-white rounded-lg shadow-lg p-2 space-x-2"
            style={{
                // Position the toolbar above the selected element
                top: selectedElement.y - 60, // 60px offset
                left: selectedElement.x,
            }}
        >
            {/* Text Content Input */}
            <input
                type="text"
                value={selectedElement.text}
                onChange={(e) => handleUpdate({ text: e.target.value })}
                className="border border-gray-300 rounded-md px-2 py-1 w-32"
            />

            {/* Font Size Input */}
            <input
                type="number"
                value={selectedElement.fontSize}
                onChange={(e) => handleUpdate({ fontSize: parseInt(e.target.value, 10) })}
                className="border border-gray-300 rounded-md px-2 py-1 w-20"
            />

            {/* Color Picker Input */}
            <input
                type="color"
                value={selectedElement.fill}
                onChange={(e) => handleUpdate({ fill: e.target.value })}
                className="h-8 w-8 p-0 border-none rounded-md cursor-pointer"
                title="Change text color"
            />
        </div>
    );
};

export default ContextualToolbar;