import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectElements,
  selectSelectedElementId,
  selectElement,
  toggleElementVisibility,
  toggleElementLock,
  reorderElements,
} from '../editorSlice';
import EyeIcon from '../../../assets/icons/EyeIcon';
import LockIcon from '../../../assets/icons/LockIcon';

const LayersPanel = () => {
  const dispatch = useDispatch();
  const elements = useSelector(selectElements);
  const selectedElementId = useSelector(selectSelectedElementId);
  
  // We reverse the array for display so the top layer is at the top of the list
  const reversedElements = [...elements].reverse();

  const handleDragStart = (e: React.DragEvent, index: number) => {
    const originalIndex = elements.length - 1 - index;
    e.dataTransfer.setData('text/plain', originalIndex.toString());
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    const dragIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
    const hoverIndex = elements.length - 1 - index;
    if (dragIndex !== hoverIndex) {
      dispatch(reorderElements({ dragIndex, hoverIndex }));
    }
  };

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-lg font-semibold p-4 border-b border-gray-200">Layers</h3>
      <ul className="flex-1 overflow-y-auto">
        {reversedElements.map((element, index) => (
          <li
            key={element.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, index)}
            onClick={() => dispatch(selectElement(element.id))}
            className={`flex items-center p-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 ${
              selectedElementId === element.id ? 'bg-blue-100' : ''
            }`}
          >
            <span className="flex-1 truncate">{element.type === 'text' ? element.text : 'Shape'}</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(toggleElementLock(element.id));
                }}
                className={`p-1 rounded ${element.isLocked ? 'text-blue-600' : 'text-gray-400'}`}
              >
                <LockIcon />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(toggleElementVisibility(element.id));
                }}
                className={`p-1 rounded ${element.isVisible ? 'text-blue-600' : 'text-gray-400'}`}
              >
                <EyeIcon />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LayersPanel;