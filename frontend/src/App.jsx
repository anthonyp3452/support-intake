import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import ResultDisplay from './components/ResultDisplay';
import axios from 'axios';
import { Sparkles, BrainCircuit } from 'lucide-react';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    setIsProcessing(true);
    setResult(null);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.error) {
        setError(response.data.error);
        if (response.data.result) {
          setResult(response.data.result);
        }
      } else {
        setResult(response.data.result);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || err.message || 'Ocurrió un error al procesar el archivo');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-[500px] opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent blur-3xl mix-blend-screen" />
      </div>
      <div className="absolute bottom-0 right-[-20%] w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center py-16 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <div className="flex justify-center items-center mb-6">
            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl shadow-indigo-500/20 ring-1 ring-white/10 relative">
              <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse" />
              <BrainCircuit className="w-10 h-10 text-white relative z-10" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-200 mb-4">
            SmartSupport AI
          </h1>
          <p className="text-lg text-indigo-200/80 leading-relaxed">
            Análisis inteligente de documentos propulsado por agentes IA.
            <br /> Sube una imagen o PDF para extraer, clasificar y validar el contenido automáticamente.
          </p>
        </div>

        <div className="w-full max-w-4xl mx-auto space-y-8">
          <FileUpload onUpload={handleUpload} isProcessing={isProcessing} />

          {error && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full bg-red-500/10 border border-red-500/20 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-start gap-4">
              <div className="p-2 bg-red-500/20 rounded-full shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="pt-1">
                <h3 className="text-red-400 font-semibold mb-1">Error del sistema</h3>
                <p className="text-sm text-red-300 pointer-events-none">{error}</p>
              </div>
            </div>
          )}

          <ResultDisplay data={result} />
        </div>
      </div>
    </div>
  );
}

export default App;
