import { useState } from 'react';
import LayersPanel from './LayersPanel';
import PropertiesTab from './PropertiesTab';

type ActiveTab = 'properties' | 'layers';

const PropertiesPanel = () => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('properties'); // Default to properties now

    return (
        <aside className="w-72 bg-white border-l border-gray-300 flex flex-col">
            <div className="flex border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('properties')}
                    className={`flex-1 p-2 text-sm font-medium ${activeTab === 'properties' ? 'bg-gray-200 text-gray-800' : 'text-gray-500 hover:bg-gray-100'
                        }`}
                >
                    Properties
                </button>
                <button
                    onClick={() => setActiveTab('layers')}
                    className={`flex-1 p-2 text-sm font-medium ${activeTab === 'layers' ? 'bg-gray-200 text-gray-800' : 'text-gray-500 hover:bg-gray-100'
                        }`}
                >
                    Layers
                </button>
            </div>
            <div className="flex-1 overflow-y-auto">
                {activeTab === 'properties' && <PropertiesTab />}
                {activeTab === 'layers' && <LayersPanel />}
            </div>
        </aside>
    );
};

export default PropertiesPanel;