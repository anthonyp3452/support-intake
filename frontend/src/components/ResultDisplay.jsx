import React from 'react';
import { AlertCircle, CheckCircle2, ShieldAlert, FileText, Activity, HelpCircle, AlertTriangle, Layers } from 'lucide-react';

const ResultDisplay = ({ data }) => {
  if (!data) return null;

  const { status, document_type, summary, extracted_data, warnings, needs_clarification, clarifying_questions, tool_trace } = data;

  const getStatusInfo = () => {
    switch (status) {
      case 'success': return {
        color: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
        icon: <CheckCircle2 className="w-8 h-8 text-emerald-400" />,
        label: 'Análisis Exitoso'
      };
      case 'needs_review': return {
        color: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400',
        icon: <AlertTriangle className="w-8 h-8 text-amber-400" />,
        label: 'Requiere Revisión'
      };
      case 'error': return {
        color: 'from-red-500/20 to-red-500/5 border-red-500/30 text-red-400',
        icon: <ShieldAlert className="w-8 h-8 text-red-400" />,
        label: 'Error en Análisis'
      };
      default: return {
        color: 'from-slate-500/20 to-slate-500/5 border-slate-500/30 text-slate-400',
        icon: <Activity className="w-8 h-8 text-slate-400" />,
        label: 'Desconocido'
      };
    }
  };

  const badgeInfo = getStatusInfo();

  return (
    <div className="w-full mt-8 space-y-6 animate-in slide-in-from-bottom-8 fade-in duration-700">
      
      {/* Banner Principal */}
      <div className={`relative overflow-hidden flex items-center p-6 rounded-3xl border bg-gradient-to-r shadow-2xl backdrop-blur-sm ${badgeInfo.color}`}>
        <div className="absolute -right-10 -top-10 opacity-10">
          {badgeInfo.icon}
        </div>
        <div className="mr-5 p-3 rounded-2xl bg-slate-900/50 border border-white/5 backdrop-blur-md shadow-inner">
          {badgeInfo.icon}
        </div>
        <div className="z-10 relative">
          <h2 className="text-2xl font-bold tracking-tight mb-1 flex items-center gap-3">
            {badgeInfo.label}
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-900/50 border border-white/10 text-slate-300">
              {document_type.replace('_', ' ')}
            </span>
          </h2>
          <p className="text-sm opacity-90 text-slate-200 mt-2 max-w-2xl leading-relaxed">{summary}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Izquierda - Datos del Documento */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl">
            <h3 className="text-lg font-semibold text-white mb-5 flex items-center border-b border-slate-700 pb-4">
              <Layers className="w-5 h-5 mr-3 text-indigo-400" /> 
              Datos Extraídos (Estructurados)
            </h3>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-2xl pointer-events-none" />
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/50 overflow-x-auto shadow-inner relative z-10">
                <pre className="text-sm font-mono text-indigo-200 whitespace-pre-wrap leading-relaxed">
                  {JSON.stringify(extracted_data, null, 2)}
                </pre>
              </div>
            </div>
          </div>

          {(warnings?.length > 0 || needs_clarification) && (
            <div className="bg-amber-500/10 backdrop-blur-xl border border-amber-500/20 p-6 rounded-3xl shadow-xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
              <h3 className="text-lg font-semibold text-amber-400 mb-5 flex items-center">
                <AlertCircle className="w-5 h-5 mr-3" /> 
                Acción Requerida del Usuario
              </h3>
              
              {warnings?.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-amber-300 mb-3 text-sm uppercase tracking-wide">Advertencias Detectadas:</h4>
                  <ul className="space-y-3">
                    {warnings.map((w, i) => (
                      <li key={i} className="flex items-start text-sm text-amber-200/90 bg-amber-500/10 p-3 rounded-xl">
                        <span className="mr-3 mt-0.5 text-amber-400">•</span>
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {needs_clarification && clarifying_questions?.length > 0 && (
                <div>
                  <h4 className="font-semibold text-amber-300 mb-3 text-sm uppercase tracking-wide">Preguntas de Aclaración:</h4>
                  <ul className="space-y-3">
                    {clarifying_questions.map((q, i) => (
                      <li key={i} className="flex items-center bg-slate-900/50 p-4 rounded-xl border border-amber-500/20 shadow-md text-sm text-slate-200">
                        <HelpCircle className="w-5 h-5 mr-3 text-amber-400 shrink-0" /> 
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Columna Derecha - Traza de Tools */}
        <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl h-fit">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center border-b border-slate-700 pb-4">
            <Activity className="w-5 h-5 mr-3 text-purple-400" /> 
            Workflow del Agente (Tools)
          </h3>
          <div className="relative border-l-2 border-slate-700 ml-4 space-y-8">
            {tool_trace?.map((trace, i) => (
              <div key={i} className="pl-6 relative group">
                <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-4 border-slate-800 transition-transform group-hover:scale-125 ${trace.success ? 'bg-emerald-400' : 'bg-red-400'}`}></div>
                
                <h4 className="text-sm font-bold text-slate-200 font-mono tracking-tight">{trace.tool}</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{trace.reason}</p>
                <div className="mt-2.5">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border ${trace.success ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'}`}>
                    {trace.success ? 'Logrado' : 'Falló'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
