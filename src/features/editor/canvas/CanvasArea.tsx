import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Stage, Layer, Text, Transformer, Rect, Image as KonvaImage } from 'react-konva';
import Konva from 'konva';
import {
    selectElements,
    selectSelectedElementId,
    selectElement,
    updateElement,
    type ImageElement,
} from '../editorSlice';
import { useImage } from '../../../hooks/useImage';


const A4_WIDTH = 595;
const A4_HEIGHT = 842;

// Create the new wrapper component INSIDE or ABOVE CanvasArea.tsx
const ImageComponent = ({ element }: { element: ImageElement }) => {
    const image = useImage(element.src);

    // Konva's Image component needs an actual image object, not a URL
    // The useImage hook provides this once it's loaded
    return <KonvaImage image={image} {...element} />;
};

const CanvasArea = () => {
    const dispatch = useDispatch();
    const elements = useSelector(selectElements);
    const selectedElementId = useSelector(selectSelectedElementId);

    // Refs for Konva nodes
    const stageRef = useRef<Konva.Stage>(null);
    const transformerRef = useRef<Konva.Transformer>(null);

    useEffect(() => {
        // This effect handles attaching the transformer to the selected node
        const transformer = transformerRef.current;
        const stage = stageRef.current;

        // Find the currently selected element from the state
        const selectedElement = elements.find(el => el.id === selectedElementId)

        if (transformer && stage) {
            // Attach to the selected node ONLY if it exists and is NOT locked
            if (selectedElementId && selectedElement && !selectedElement.isLocked) {
                // Find the Konva node corresponding to the selected element
                const selectedNode = stage.findOne('#' + selectedElementId);
                if (selectedNode) {
                    transformer.nodes([selectedNode]);
                } else {
                    transformer.nodes([]);
                }
            } else {
                transformer.nodes([]);
            }
            transformer.getLayer()?.batchDraw();
        }
    }, [selectedElementId, elements]); // Rerun this effect when the selection changes

    const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
        // Deselect if the click is on the stage itself (not a shape)
        if (e.target === e.target.getStage()) {
            dispatch(selectElement(null));
        }
    };

    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="bg-white shadow-lg">
                <Stage
                    ref={stageRef}
                    width={A4_WIDTH}
                    height={A4_HEIGHT}
                    onClick={handleStageClick}
                >
                    <Layer>
                        {elements.map((element) => {


                            if (element.type === 'text') {

                                // Determine what text to display on the canvas
                                const displayText = element.isPlaceholder
                                    ? `{{${element.placeholderKey}}}` // e.g., "{{user_name}}"
                                    : element.text;

                                return (
                                    <Text
                                        key={element.id}
                                        id={element.id}
                                        {...element}
                                        text={displayText}
                                        draggable={!element.isLocked} // Draggable only if not locked
                                        visible={element.isVisible}   // Use the isVisible prop
                                        onClick={(e) => {
                                            if (!element.isLocked) {
                                                dispatch(selectElement(element.id));
                                            }
                                            e.cancelBubble = true; // Prevent stage click from firing
                                        }}
                                        onTap={() => { if (!element.isLocked) dispatch(selectElement(element.id)) }}

                                        onDragEnd={(e) => {
                                            dispatch(
                                                updateElement({
                                                    id: element.id,
                                                    changes: { x: e.target.x(), y: e.target.y() },
                                                })
                                            );
                                        }}

                                        onTransformEnd={(e) => {
                                            const node = e.target;
                                            const scaleX = node.scaleX();
                                            const scaleY = node.scaleY();

                                            // Reset scale to 1 to avoid compounding transformations
                                            node.scaleX(1);
                                            node.scaleY(1);

                                            dispatch(
                                                updateElement({
                                                    id: element.id,
                                                    changes: {
                                                        x: node.x(),
                                                        y: node.y(),
                                                        // Set the new width and height based on the scale
                                                        width: Math.max(5, node.width() * scaleX),
                                                        height: Math.max(node.height() * scaleY),
                                                        rotation: node.rotation(),
                                                    },
                                                })
                                            );
                                        }}
                                    />
                                );
                            }

                            if (element.type === 'shape' && element.shapeType === 'rect') {
                                return (
                                    <Rect
                                        key={element.id}
                                        id={element.id}
                                        {...element}
                                        draggable={!element.isLocked}
                                        visible={element.isVisible}
                                        onClick={(e) => {
                                            if (!element.isLocked) dispatch(selectElement(element.id));
                                            e.cancelBubble = true;
                                        }}
                                        onTap={() => { if (!element.isLocked) dispatch(selectElement(element.id)) }}
                                        onDragEnd={(e) => { /* ... (same as Text) */ }}
                                        onTransformEnd={(e) => { /* ... (same as Text) */ }}
                                    />
                                );
                            }

                            if (element.type === 'image') {
                                return (
                                    <ImageComponent
                                        key={element.id}
                                        element={{
                                            ...element,
                                            id: element.id, // Ensure id is passed for transformer
                                            draggable: !element.isLocked,
                                            visible: element.isVisible,
                                            onClick: (e) => {
                                                if (!element.isLocked) dispatch(selectElement(element.id));
                                                e.cancelBubble = true;
                                            },
                                            onTap: () => { if (!element.isLocked) dispatch(selectElement(element.id)) },
                                            onDragEnd: (e) => { /* ... (same as Text/Rect) */ },
                                            onTransformEnd: (e) => { /* ... (same as Text/Rect) */ },
                                        }}
                                    />
                                );
                            }

                            return null;
                        })}
                        {/* The Transformer is rendered here, but attached via the effect */}
                        <Transformer
                            ref={transformerRef}
                            boundBoxFunc={(oldBox, newBox) => {
                                // Limit the size of the transformer for text
                                if (newBox.width < 5 || newBox.height < 5) {
                                    return oldBox;
                                }
                                return newBox;
                            }}
                        />
                    </Layer>
                </Stage>
            </div>
        </div>
    );
};

export default CanvasArea;