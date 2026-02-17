'use client';

import { Upload } from 'lucide-react';
import { useState } from 'react';

export default function UploadProject() {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Handle file drop logic here
  };

  return (
    <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6">
      <h2 className="text-white text-lg font-semibold mb-4">Upload Project</h2>
      
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-purple-500 bg-purple-500/10'
            : 'border-[#2a2a2a] bg-[#0a0a0a]'
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-[#1a1a1a] rounded-lg flex items-center justify-center">
            <Upload className="w-8 h-8 text-gray-400" />
          </div>
          <div>
            <p className="text-white text-sm font-medium mb-1">
              Drag and drop your project folder or ZIP file
            </p>
          </div>
        </div>
      </div>

      <div className="text-center my-4">
        <span className="text-gray-400 text-sm">or</span>
      </div>

      <button 
        type="button"
        suppressHydrationWarning
        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-all"
      >
        Browse Files
      </button>
    </div>
  );
}
