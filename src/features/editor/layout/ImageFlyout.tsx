import React, { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { addElement } from '../editorSlice';
import type { ImageElement } from '../editorSlice';

interface ImageFlyoutProps {
    onClose: () => void;
}

const ImageFlyout = ({ onClose }: ImageFlyoutProps) => {
    const dispatch = useDispatch();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const src = e.target?.result as string;
            const img = new window.Image();
            img.src = src;
            img.onload = () => {
                const defaultImageElement: Omit<ImageElement, 'id' | 'isVisible' | 'isLocked'> = {
                    type: 'image',
                    x: 100, y: 100,
                    width: img.width * 0.5, // Start at 50% of original size
                    height: img.height * 0.5,
                    rotation: 0,
                    src: src,
                    isPlaceholder: false,
                    placeholderKey: 'image_placeholder',
                };
                dispatch(addElement(defaultImageElement));
                onClose(); // Close the flyout
            };
        };
        reader.readAsDataURL(file);

        // Reset the input value to allow uploading the same file again
        event.target.value = '';
    };

    return (
        <div className="absolute left-full top-0 ml-2 w-60 bg-white rounded-lg shadow-lg border border-gray-200 p-2">
            <h4 className="font-semibold text-gray-800 px-2 pb-2">Images</h4>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg, image/gif, image/svg+xml"
            />
            <button
                onClick={handleUploadClick}
                className="w-full bg-blue-600 text-white p-2 text-sm rounded-md hover:bg-blue-700"
            >
                Upload Image
            </button>
            {/* Asset library / Stock photos would go here later */}
        </div>
    );
};

export default ImageFlyout;