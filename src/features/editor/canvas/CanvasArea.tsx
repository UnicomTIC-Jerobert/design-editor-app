import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Stage, Layer, Text, Transformer } from 'react-konva';
import Konva from 'konva';
import {
    selectElements,
    selectSelectedElementId,
    selectElement,
    updateElement,
} from '../editorSlice';


const A4_WIDTH = 595;
const A4_HEIGHT = 842;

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

        if (transformer && stage) {
            if (selectedElementId) {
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
    }, [selectedElementId]); // Rerun this effect when the selection changes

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
                                return (
                                    <Text
                                        key={element.id}
                                        id={element.id}
                                        {...element}
                                        draggable
                                        onClick={() => dispatch(selectElement(element.id))}
                                        onTap={() => dispatch(selectElement(element.id))}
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