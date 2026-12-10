import React, { useMemo } from 'react';
import { Printer, Trash2, Upload, ArrowLeft, BookmarkCheck } from 'lucide-react';
import { CitationFormData, SavedCitation } from '../types/coip';
import { COIP_INFRACTIONS } from '../data/coipData';
import { formatUSD } from '../utils/validators';
import { PrintableCitation } from './PrintableCitation';

interface PrintHistoryViewProps {
  currentData: CitationFormData;
  sbuValue: number;
  applyLottv2021PointsRule: boolean;
  savedCitations: SavedCitation[];
  onLoadCitation: (saved: SavedCitation) => void;
  onDeleteCitation: (id: string) => void;
  onBackToSimulator: () => void;
}

export const PrintHistoryView: React.FC<PrintHistoryViewProps> = ({
  currentData,
  sbuValue,
  applyLottv2021PointsRule,
  savedCitations,
  onLoadCitation,
  onDeleteCitation,
  onBackToSimulator,
}) => {
  const currentInfraction = useMemo(
    () =>
      COIP_INFRACTIONS.find((i) => i.id === currentData.infractionId) ??
      COIP_INFRACTIONS[0],
    [currentData.infractionId],
  );

  return (
    <div className="space-y-6">
      {/* Barra superior no imprimible */}
      <div className="no-print bg-white border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-lg sm:text-xl font-bold text-slate-950">
            Vista Previa Imprimible (Formato A4) e Historial
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Revisa la boleta completa lista para impresión o recupera simulaciones guardadas previamente.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToSimulator}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al editor</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-sky-700 text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir / Guardar PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Documento A4 Imprimible */}
        <div className="xl:col-span-8 flex justify-center">
          <div className="w-full max-w-[820px]">
            <PrintableCitation
              data={currentData}
              infraction={currentInfraction}
              sbuValue={sbuValue}
              applyLottv2021PointsRule={applyLottv2021PointsRule}
            />
          </div>
        </div>

        {/* Historial de Prácticas Guardadas */}
        <aside className="no-print xl:col-span-4 bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-sky-700" />
              <h2 className="font-display text-sm font-bold text-slate-950">
                Prácticas Guardadas ({savedCitations.length})
              </h2>
            </div>
            <span className="text-[11px] text-slate-500">Almacenamiento local</span>
          </div>

          {savedCitations.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <p className="text-sm font-medium text-slate-700">
                Aún no has guardado citaciones
              </p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                En el Simulador, haz clic en “Guardar” para conservar ejercicios y compararlos luego.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 max-h-[600px] overflow-y-auto">
              {savedCitations.map((item) => {
                const inf =
                  COIP_INFRACTIONS.find((i) => i.id === item.data.infractionId) ??
                  COIP_INFRACTIONS[0];
                const mult = (inf.sbuPercentage / 100) * item.sbuValue;
                return (
                  <div key={item.id} className="py-3.5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs font-semibold text-slate-900">
                          {item.data.folio}
                        </p>
                        <p className="text-xs font-medium text-slate-800 mt-0.5">
                          {item.data.driverName || 'Sin nombre'} ·{' '}
                          <span className="font-mono">{item.data.plate}</span>
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-sky-800 shrink-0">
                        {inf.sbuPercentage > 0 ? formatUSD(mult) : 'Especial'}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-600 line-clamp-2">
                      {inf.article} ({inf.classLabel}) — {inf.title}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-slate-400 font-mono">
                        {new Date(item.savedAt).toLocaleDateString('es-EC')}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onLoadCitation(item)}
                          className="flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-900 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Cargar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCitation(item.id)}
                          aria-label={`Eliminar boleta ${item.data.folio}`}
                          className="flex items-center gap-1 text-xs font-medium text-red-700 hover:text-red-900 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Borrar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
