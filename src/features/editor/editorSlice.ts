import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

// Define the common properties for all elements
interface BaseElement {
    id: string;
    x: number;
    y: number;
    width?: number;
    height?: number;
    rotation: number;
    isVisible: boolean;
    isLocked: boolean;
}

// Define specific properties for a Text element
export interface TextElement extends BaseElement {
    type: 'text';
    text: string;
    fontSize: number;
    fontFamily: string;
    fill: string;
    isPlaceholder: boolean; // Is this element a placeholder?
    placeholderKey: string; // The key for the placeholder, e.g., "user_name"
}


export type CanvasElement = TextElement;

interface EditorState {
    elements: CanvasElement[];
    selectedElementId: string | null;
}

const initialState: EditorState = {
    elements: [],
    selectedElementId: null,
};

const editorSlice = createSlice({
    name: 'editor',
    initialState,
    reducers: {
        // This reducer adds a new element to the canvas
        addElement: (state, action: PayloadAction<Omit<TextElement, 'id' | 'isVisible' | 'isLocked' | 'isPlaceholder' | 'placeholderKey'>>) => {
            const newElement: TextElement = {
                id: nanoid(),
                isVisible: true,
                isLocked: false,
                isPlaceholder: false, // Default to static content
                placeholderKey: 'placeholder_key', // Default key
                ...(action.payload as TextElement),
            };
            state.elements.push(newElement);
            state.selectedElementId = newElement.id;
        },
        // Action to set the selected element
        selectElement: (state, action: PayloadAction<string | null>) => {
            state.selectedElementId = action.payload;
        },
        // Action to update an element's properties
        updateElement: (
            state,
            action: PayloadAction<{ id: string; changes: Partial<CanvasElement> }>
        ) => {
            const { id, changes } = action.payload;
            const element = state.elements.find((el) => el.id === id);
            if (element) {
                // Apply the changes to the element
                Object.assign(element, changes);
            }
        },
        // New reducer to toggle visibility
        toggleElementVisibility: (state, action: PayloadAction<string>) => {
            const element = state.elements.find((el) => el.id === action.payload);
            if (element) {
                element.isVisible = !element.isVisible;
            }
        },
        // New reducer to toggle lock state
        toggleElementLock: (state, action: PayloadAction<string>) => {
            const element = state.elements.find((el) => el.id === action.payload);
            if (element) {
                element.isLocked = !element.isLocked;
            }
        },
        // New reducer to reorder elements
        reorderElements: (state, action: PayloadAction<{ dragIndex: number; hoverIndex: number }>) => {
            const { dragIndex, hoverIndex } = action.payload;
            const [removed] = state.elements.splice(dragIndex, 1);
            state.elements.splice(hoverIndex, 0, removed);
        },
    },
});

export const {
    addElement,
    selectElement,
    updateElement,
    toggleElementVisibility,
    toggleElementLock,
    reorderElements
} = editorSlice.actions;

// Selector to get all elements from the state
export const selectElements = (state: RootState) => state.editor.elements;

// New selector for the selected element ID
export const selectSelectedElementId = (state: RootState) => state.editor.selectedElementId;

export default editorSlice.reducer;