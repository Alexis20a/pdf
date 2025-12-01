import React, { useState, useEffect } from 'react';
import { PDFViewer } from './components/PDFViewer';
import { AIChatSidebar } from './components/AIChatSidebar';
import { MessageSquare, X } from 'lucide-react';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(true);

  // Convert File to Base64 when file changes
  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove data URL prefix (e.g., "data:application/pdf;base64,") for API usage
        // Note: The GenAI SDK usually expects the raw base64 data without the prefix for inlineData
        const base64Data = base64String.split(',')[1];
        setPdfBase64(base64Data);
      };
      reader.readAsDataURL(file);
      
      // Auto open chat on mobile/desktop when file loads
      setIsChatOpen(true);
    } else {
      setPdfBase64(null);
    }
  }, [file]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50">
      {/* Main Content (PDF Viewer) */}
      <div className={`flex-1 transition-all duration-300 ease-in-out relative flex flex-col ${isChatOpen && file ? 'md:mr-0' : ''}`}>
        <PDFViewer 
          file={file} 
          onFileChange={setFile} 
        />
        
        {/* Toggle Chat Button (Floating) */}
        {file && !isChatOpen && (
          <button
            onClick={() => setIsChatOpen(true)}
            className="absolute bottom-6 right-6 z-20 p-4 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
            title="Abrir chat IA"
          >
            <MessageSquare size={24} />
          </button>
        )}
      </div>

      {/* Right Sidebar (Chat) */}
      {/* On desktop: static width. On mobile: absolute overlay */}
      <div className={`
        fixed inset-y-0 right-0 z-30 w-full md:relative md:w-96 transform transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
        ${isChatOpen ? 'translate-x-0' : 'translate-x-full md:hidden'}
      `}>
         <AIChatSidebar 
           isOpen={isChatOpen} 
           pdfBase64={pdfBase64}
           onClose={() => setIsChatOpen(false)}
         />
      </div>
    </div>
  );
};

export default App;