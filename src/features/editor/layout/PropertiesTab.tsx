import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../../app/store';
import { updateElement } from '../editorSlice';
import type { TextElement } from '../editorSlice';

const PropertiesTab = () => {
    const dispatch = useDispatch();
    const { elements, selectedElementId } = useSelector((state: RootState) => state.editor);

    if (!selectedElementId) {
        return <div className="p-4 text-gray-500">Select an element to see its properties.</div>;
    }

    const selectedElement = elements.find(el => el.id === selectedElementId);

    if (!selectedElement) {
        return <div className="p-4 text-gray-500">Element not found.</div>;
    }

    // Helper function to dispatch updates
    const handleUpdate = (changes: Partial<TextElement>) => {
        dispatch(updateElement({ id: selectedElementId, changes }));
    };

    // Render specific properties for a Text Element
    if (selectedElement.type === 'text') {
        const textElement = selectedElement as TextElement;
        return (
            <div className="p-4 space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Text Properties</h3>

                {/* Content Type Toggle */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Content Type</label>
                    <div className="flex rounded-md shadow-sm">
                        <button
                            onClick={() => handleUpdate({ isPlaceholder: false })}
                            className={`flex-1 p-2 text-sm rounded-l-md ${!textElement.isPlaceholder ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            Static
                        </button>
                        <button
                            onClick={() => handleUpdate({ isPlaceholder: true })}
                            className={`flex-1 p-2 text-sm rounded-r-md border-l border-gray-200 ${textElement.isPlaceholder ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            Placeholder
                        </button>
                    </div>
                </div>

                {/* Conditional Input Field */}
                {textElement.isPlaceholder ? (
                    <div>
                        <label htmlFor="placeholderKey" className="block text-sm font-medium text-gray-700">
                            Parameter Name
                        </label>
                        <input
                            type="text"
                            id="placeholderKey"
                            value={textElement.placeholderKey}
                            onChange={(e) => handleUpdate({ placeholderKey: e.target.value })}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        />
                    </div>
                ) : (
                    <div>
                        <label htmlFor="staticText" className="block text-sm font-medium text-gray-700">
                            Text
                        </label>
                        <textarea
                            id="staticText"
                            rows={3}
                            value={textElement.text}
                            onChange={(e) => handleUpdate({ text: e.target.value })}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        />
                    </div>
                )}
            </div>
        );
    }

    if (selectedElement.type === 'shape') {
        const shapeElement = selectedElement as ShapeElement;
        return (
            <div className="p-4 space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Shape Properties</h3>

                {/* Fill Color */}
                <div className="flex justify-between items-center">
                    <label htmlFor="fillColor" className="text-sm font-medium text-gray-700">Fill</label>
                    <input
                        type="color"
                        id="fillColor"
                        value={shapeElement.fill}
                        onChange={(e) => handleUpdate({ fill: e.target.value })}
                        className="h-8 w-12 p-0 border-none rounded-md cursor-pointer"
                    />
                </div>

                {/* Stroke Color */}
                <div className="flex justify-between items-center">
                    <label htmlFor="strokeColor" className="text-sm font-medium text-gray-700">Stroke</label>
                    <input
                        type="color"
                        id="strokeColor"
                        value={shapeElement.stroke}
                        onChange={(e) => handleUpdate({ stroke: e.target.value })}
                        className="h-8 w-12 p-0 border-none rounded-md cursor-pointer"
                    />
                </div>

                {/* Stroke Width */}
                <div>
                    <label htmlFor="strokeWidth" className="block text-sm font-medium text-gray-700">Stroke Width</label>
                    <input
                        type="number"
                        id="strokeWidth"
                        min="0"
                        value={shapeElement.strokeWidth}
                        onChange={(e) => handleUpdate({ strokeWidth: parseInt(e.target.value, 10) || 0 })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                    />
                </div>
            </div>
        );
    }

    if (selectedElement.type === 'image') {
        const imageElement = selectedElement as ImageElement;
        return (
            <div className="p-4 space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Image Properties</h3>

                {/* Content Type Toggle */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Content Type</label>
                    <div className="flex rounded-md shadow-sm">
                        <button
                            onClick={() => handleUpdate({ isPlaceholder: false })}
                            className={`flex-1 p-2 text-sm rounded-l-md ${!imageElement.isPlaceholder ? 'bg-blue-600 text-white' : 'hover:bg-gray-50'}`}
                        >
                            Static
                        </button>
                        <button
                            onClick={() => handleUpdate({ isPlaceholder: true })}
                            className={`flex-1 p-2 text-sm rounded-r-md border-l ${imageElement.isPlaceholder ? 'bg-blue-600 text-white' : 'hover:bg-gray-50'}`}
                        >
                            Placeholder
                        </button>
                    </div>
                </div>

                {imageElement.isPlaceholder ? (
                    <div>
                        <label htmlFor="placeholderKey" className="block text-sm font-medium text-gray-700">Parameter Name</label>
                        <input
                            type="text"
                            id="placeholderKey"
                            value={imageElement.placeholderKey}
                            onChange={(e) => handleUpdate({ placeholderKey: e.target.value })}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                        />
                    </div>
                ) : (
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Image Preview</label>
                        <img src={imageElement.src} alt="Preview" className="mt-1 w-full rounded-md border border-gray-300" />
                    </div>
                )}
            </div>
        );
    }

    return <div className="p-4">Properties for this element type are not yet implemented.</div>;
};

export default PropertiesTab;