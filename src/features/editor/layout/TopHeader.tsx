import { Link, useParams } from 'react-router-dom';
import AutoSaveManager from '../AutoSaveManager';

const TopHeader = () => {
  const { templateId } = useParams<{ templateId: string }>();

  return (
    <header className="h-16 bg-white border-b border-gray-300 flex items-center justify-between px-4 text-gray-800">
      <Link to="/" className="text-sm font-medium hover:text-blue-600">
        &larr; Back to Dashboard
      </Link>
      <div className="flex-1 text-center">
        {/* We could show the design name here later */}
      </div>
      {templateId && <AutoSaveManager documentId={templateId} />}
    </header>
  );
};

export default TopHeader;