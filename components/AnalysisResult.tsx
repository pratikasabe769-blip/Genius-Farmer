import React, { useState, useEffect } from 'react';
import { AnalysisResult as AnalysisResultType } from '../types';

interface AnalysisResultProps {
  result: AnalysisResultType;
  onReset: () => void;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result: initialResult, onReset }) => {
  const [result, setResult] = useState(initialResult);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(initialResult);

  // Sync state if prop changes (e.g. new analysis)
  useEffect(() => {
    setResult(initialResult);
    setEditForm(initialResult);
  }, [initialResult]);

  const handleSave = () => {
    setResult(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(result);
    setIsEditing(false);
  };

  const handleChange = (field: keyof AnalysisResultType, value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-green-500 overflow-hidden animate-fade-in-up ring-4 ring-green-50">
        <div className="bg-green-600 px-6 py-4 flex justify-between items-center">
          <h2 className="text-white text-xl font-bold flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Editing Diagnosis
          </h2>
          <div className="flex gap-2">
            <button onClick={handleCancel} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors">Cancel</button>
            <button onClick={handleSave} className="bg-white text-green-700 hover:bg-green-50 px-4 py-1 rounded-lg text-sm font-bold shadow-sm transition-colors">Save Changes</button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Disease Name</label>
                <input 
                  type="text" 
                  value={editForm.diseaseName} 
                  onChange={(e) => handleChange('diseaseName', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
             </div>
             <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Confidence</label>
                <select 
                  value={editForm.confidence} 
                  onChange={(e) => handleChange('confidence', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
             </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Description</label>
            <textarea 
              rows={3}
              value={editForm.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-green-600 uppercase mb-1">Organic Solution</label>
              <textarea 
                rows={4}
                value={editForm.organicSolution}
                onChange={(e) => handleChange('organicSolution', e.target.value)}
                className="w-full p-2 border border-green-200 bg-green-50 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-blue-600 uppercase mb-1">Chemical Solution</label>
              <textarea 
                rows={4}
                value={editForm.chemicalSolution}
                onChange={(e) => handleChange('chemicalSolution', e.target.value)}
                className="w-full p-2 border border-blue-200 bg-blue-50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

           <div>
            <label className="block text-xs font-semibold text-amber-600 uppercase mb-1">Prevention</label>
            <textarea 
              rows={3}
              value={editForm.preventativeMeasures}
              onChange={(e) => handleChange('preventativeMeasures', e.target.value)}
              className="w-full p-2 border border-amber-200 bg-amber-50 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in-up relative group">
      {/* Header Badge */}
      <div className="bg-green-600 px-6 py-4 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-green-100 text-xs font-semibold uppercase tracking-wider">Diagnosis</span>
          <h2 className="text-white text-2xl font-bold">{result.diseaseName}</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/30">
            <span className="text-white text-sm font-medium">
               {result.confidence} Confidence
            </span>
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-colors"
            title="Edit Diagnosis"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        
        {/* Description */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
          <h3 className="flex items-center gap-2 text-gray-900 font-semibold mb-2">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Symptoms & Observations
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-wrap">{result.description}</p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Organic Solution */}
          <div className="bg-green-50 p-5 rounded-xl border border-green-100">
            <h3 className="flex items-center gap-2 text-green-800 font-bold mb-3">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              Organic Solution
            </h3>
            <p className="text-green-900 text-sm leading-relaxed whitespace-pre-wrap">{result.organicSolution}</p>
          </div>

          {/* Chemical Solution */}
          <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
            <h3 className="flex items-center gap-2 text-blue-800 font-bold mb-3">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              Chemical Solution
            </h3>
            <p className="text-blue-900 text-sm leading-relaxed whitespace-pre-wrap">{result.chemicalSolution}</p>
          </div>
        </div>

        {/* Preventative Measures */}
        <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
           <h3 className="flex items-center gap-2 text-amber-800 font-bold mb-3">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              Prevention
            </h3>
            <p className="text-amber-900 text-sm leading-relaxed whitespace-pre-wrap">{result.preventativeMeasures}</p>
        </div>

        <button 
          onClick={onReset}
          className="w-full py-3 bg-gray-900 hover:bg-black text-white rounded-xl font-medium transition-colors shadow-lg shadow-gray-200"
        >
          Analyze Another Plant
        </button>
      </div>
    </div>
  );
};