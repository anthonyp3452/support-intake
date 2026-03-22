import React, { useState } from 'react';
import { UploadCloud, X, FileText, Image as ImageIcon, Loader2 } from 'lucide-react';

const FileUpload = ({ onUpload, isProcessing }) => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const submitFile = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="w-full relative group">
      {/* Decorative pulse ring */}
      <div className={`absolute -inset-1 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 ${dragActive ? 'bg-indigo-500 opacity-75' : 'bg-gradient-to-r from-indigo-500 to-purple-500'}`}></div>
      
      <div className="relative w-full bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl transition-all">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
          Sube tu documento
        </h2>
        
        {!file ? (
          <form 
            className={`relative min-h-[16rem] flex flex-col items-center justify-center border-2 border-dashed rounded-2xl transition-all duration-300 overflow-hidden ${
              dragActive 
                ? 'border-indigo-400 bg-indigo-500/10 scale-[1.02]' 
                : 'border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-indigo-500/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              className="hidden"
              id="file-upload"
              accept="image/*,.pdf"
              onChange={handleChange}
            />
            <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer p-8 text-center z-10 w-full h-full">
              <div className={`mb-6 p-4 rounded-full bg-slate-900 shadow-inner border border-white/5 transition-transform duration-300 ${dragActive ? 'scale-110' : ''}`}>
                <UploadCloud className={`w-10 h-10 ${dragActive ? 'text-indigo-400' : 'text-slate-400'}`} />
              </div>
              <p className="text-xl font-medium text-slate-200 mb-2">
                Arrastra y suelta aquí
              </p>
              <p className="text-sm text-slate-400 mb-6">
                Formatos soportados: Imágenes (JPG, PNG) y Documentos (PDF)
              </p>
              <span className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-medium transition-colors shadow-sm">
                Explorar Archivos
              </span>
            </label>
          </form>
        ) : (
          <div className="flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="relative group/file p-4 bg-slate-800/50 border border-slate-700 rounded-2xl flex items-center overflow-hidden">
              <div className="p-3 bg-indigo-500/20 text-indigo-300 rounded-xl mr-4 border border-indigo-500/20">
                {file.type.startsWith('image/') ? (
                  <ImageIcon className="w-6 h-6" />
                ) : (
                  <FileText className="w-6 h-6" />
                )}
              </div>
              <div className="flex-1 min-w-0 pr-12">
                <h3 className="font-semibold text-slate-200 truncate">{file.name}</h3>
                <p className="text-sm text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button
                onClick={() => setFile(null)}
                disabled={isProcessing}
                className="absolute right-4 p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-colors disabled:opacity-50"
                title="Quitar archivo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <button
              onClick={submitFile}
              disabled={isProcessing}
              className="relative w-full overflow-hidden group/btn disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg transition-transform duration-300 group-hover/btn:scale-[1.02]"></div>
              {/* Highlight effect */}
              <div className="absolute top-0 inset-x-0 h-px w-full bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
              
              <div className="relative w-full py-4 px-6 flex justify-center items-center font-bold text-white tracking-wide">
                {isProcessing ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5 mr-3" />
                    Analizando Documento...
                  </>
                ) : (
                  'Procesar con Inteligencia Artificial'
                )}
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
