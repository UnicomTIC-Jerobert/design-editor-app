import AutoSaveManager from '../AutoSaveManager';

const TopHeader = () => {
  // For now, we'll hardcode a document ID.
  // Later, this would come from the URL (e.g., /editor/123)
  const documentId = "annual-report-template";
  
  return (
    <header className="h-16 bg-white border-b border-gray-300 flex items-center justify-between px-4 text-gray-800">
      <div>Top Header</div>
      <AutoSaveManager documentId={documentId} />
    </header>
  );
};
export default TopHeader;