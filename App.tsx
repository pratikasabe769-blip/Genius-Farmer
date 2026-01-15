import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisResult } from './components/AnalysisResult';
import { analyzeCropImage } from './services/geminiService';
import { AppState, AnalysisResult as AnalysisResultType, UploadedImage } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [result, setResult] = useState<AnalysisResultType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('scan');

  const handleImageSelected = useCallback((selectedImage: UploadedImage) => {
    setImage(selectedImage);
    setAppState(AppState.IDLE); // Ready to analyze
    setError(null);
  }, []);

  const handleAnalyze = async () => {
    if (!image) return;

    setAppState(AppState.ANALYZING);
    setError(null);

    try {
      const analysisData = await analyzeCropImage(image.base64, image.mimeType);
      setResult(analysisData);
      setAppState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setAppState(AppState.ERROR);
      setError("Failed to analyze image. Please ensure you are connected to the internet and using a valid API key.");
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="h-screen w-full flex items-center justify-center p-4 md:p-8 animate-fade-in">
      {/* Desktop App Window Container */}
      <div className="bg-white w-full max-w-7xl h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-200/50 ring-1 ring-black/5">
        
        {/* Sidebar */}
        <div className="w-full md:w-72 bg-[#1a4d2e] text-white flex flex-col justify-between shrink-0 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#FFFFFF" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.9C87.4,-34.7,90.1,-20.4,85.8,-8.3C81.5,3.8,70.2,13.7,61.3,23.5C52.4,33.3,45.9,43,36.9,50.8C27.9,58.6,16.4,64.5,3.9,69.9C-8.6,75.3,-22.1,80.2,-34.1,76.5C-46.1,72.8,-56.6,60.5,-65.4,47.1C-74.2,33.7,-81.3,19.2,-80.6,5.1C-79.9,-9,-71.4,-22.7,-61.6,-33.4C-51.8,-44.1,-40.7,-51.8,-29.3,-60.6C-17.9,-69.4,-6.2,-79.3,4.1,-84.9C14.4,-90.6,28.8,-92,41.9,-86.3L44.7,-76.4Z" transform="translate(100 100)" />
            </svg>
          </div>

          <div className="p-8 z-10">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-green-400 rounded-xl flex items-center justify-center shadow-lg shadow-green-900/20">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-900">
                  <path d="M12 22v-8" />
                  <path d="M5 12c0 3.3 2.7 6 6 6s6-2.7 6-6" />
                  <path d="M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" />
                  <path d="M9 22h6" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">Genius Farmer</h1>
                <p className="text-xs text-green-300/80">Pro Desktop Edition</p>
              </div>
            </div>

            <nav className="space-y-2">
              <button 
                onClick={() => setActiveTab('scan')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'scan' ? 'bg-white/10 text-white font-medium shadow-inner' : 'text-green-100/60 hover:bg-white/5 hover:text-white'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Scanner
              </button>
              <button 
                disabled
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-green-100/40 cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                History (Pro)
              </button>
              <button 
                disabled
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-green-100/40 cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Settings
              </button>
            </nav>
          </div>

          <div className="p-8 z-10">
            <div className="bg-[#143d24] rounded-xl p-4 border border-white/5">
              <p className="text-xs text-green-200 mb-1">Status</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-white">System Online</span>
              </div>
            </div>
            <p className="text-[10px] text-green-400/40 mt-4 text-center">Genius Farmer v2.5.0</p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 bg-[#f8fafc] flex flex-col overflow-hidden relative">
          
          {/* Top Bar */}
          <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
            <h2 className="text-lg font-bold text-gray-800">
              {appState === AppState.SUCCESS ? 'Diagnosis Report' : 'New Plant Analysis'}
            </h2>
            <div className="flex items-center gap-4">
               <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                 Gemini AI Model Active
               </div>
            </div>
          </header>

          {/* Scrollable Content */}
          <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
             {appState !== AppState.SUCCESS && !image && (
                <div className="max-w-2xl mx-auto text-center mb-10 mt-10">
                   <h3 className="text-2xl font-bold text-gray-800 mb-2">Welcome to Genius Scanner</h3>
                   <p className="text-gray-500">Upload an image or use the camera to detect plant diseases instantly.</p>
                </div>
             )}

            <div className="max-w-4xl mx-auto">
              
              {/* Analysis View */}
              {appState === AppState.SUCCESS && result && (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 animate-fade-in">
                  <div className="xl:col-span-1">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 sticky top-4">
                      <h3 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">Source</h3>
                      <div className="rounded-xl overflow-hidden aspect-square relative bg-gray-100 border border-gray-100">
                        {image && (
                          <img 
                            src={image.previewUrl} 
                            alt="Crop to analyze" 
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-2">
                        <div className="text-center p-2 bg-gray-50 rounded-lg">
                           <p className="text-[10px] text-gray-400 uppercase">Type</p>
                           <p className="text-xs font-bold text-gray-700">Image</p>
                        </div>
                         <div className="text-center p-2 bg-gray-50 rounded-lg">
                           <p className="text-[10px] text-gray-400 uppercase">Format</p>
                           <p className="text-xs font-bold text-gray-700">{image?.mimeType.split('/')[1].toUpperCase()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="xl:col-span-2">
                    <AnalysisResult result={result} onReset={handleReset} />
                  </div>
                </div>
              )}

              {/* Upload View */}
              {appState !== AppState.SUCCESS && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 mx-auto max-w-2xl">
                  {image ? (
                    <div className="space-y-6">
                      <div className="relative rounded-xl overflow-hidden aspect-video bg-gray-100 shadow-inner border border-gray-200 group">
                         <img 
                          src={image.previewUrl} 
                          alt="Preview" 
                          className="w-full h-full object-contain"
                        />
                        <button 
                          onClick={handleReset}
                          className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-sm backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
                          title="Remove image"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                        </button>
                      </div>
                      
                      {appState === AppState.ERROR && (
                        <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100 flex items-start gap-2">
                          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                          {error}
                        </div>
                      )}

                      <button
                        onClick={handleAnalyze}
                        disabled={appState === AppState.ANALYZING}
                        className={`
                          w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg shadow-green-200/50 transition-all transform active:scale-[0.99]
                          ${appState === AppState.ANALYZING 
                            ? 'bg-gray-400 cursor-not-allowed' 
                            : 'bg-green-600 hover:bg-green-500'}
                        `}
                      >
                        {appState === AppState.ANALYZING ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing Analysis...
                          </span>
                        ) : (
                          "Start Genius Analysis"
                        )}
                      </button>
                    </div>
                  ) : (
                    <ImageUploader onImageSelected={handleImageSelected} disabled={false} />
                  )}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;