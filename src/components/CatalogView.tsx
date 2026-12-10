import React, { useMemo, useState } from 'react';
import { Search, ArrowUpRight, Gauge, Scale } from 'lucide-react';
import { CoipInfraction, ContraventionClass } from '../types/coip';
import { COIP_INFRACTIONS, SPEED_LIMIT_TABLE } from '../data/coipData';
import { formatUSD } from '../utils/validators';

interface CatalogViewProps {
  sbuValue: number;
  onSimulateInfraction: (infractionId: string) => void;
}

const CLASSES: ('Todas' | ContraventionClass)[] = [
  'Todas',
  'Especial',
  'Primera Clase',
  'Segunda Clase',
  'Tercera Clase',
  'Cuarta Clase',
  'Quinta Clase',
  'Sexta Clase',
  'Séptima Clase',
];

export const CatalogView: React.FC<CatalogViewProps> = ({
  sbuValue,
  onSimulateInfraction,
}) => {
  const [query, setQuery] = useState('');
  const [activeClass, setActiveClass] = useState<'Todas' | ContraventionClass>('Todas');
  const [bannerError, setBannerError] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COIP_INFRACTIONS.filter((inf) => {
      if (activeClass !== 'Todas' && inf.classLabel !== activeClass) return false;
      if (!q) return true;
      return (
        inf.article.toLowerCase().includes(q) ||
        inf.title.toLowerCase().includes(q) ||
        inf.legalText.toLowerCase().includes(q) ||
        inf.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, activeClass]);

  const summaryRows: { label: string; article: string; sbu: string; pts: string; ppl: string }[] = [
    { label: 'Primera Clase', article: 'Art. 386', sbu: '100% SBU (1 SBU)', pts: '-10 pts', ppl: '3 días' },
    { label: 'Segunda Clase', article: 'Art. 387', sbu: '50% SBU', pts: '-9 pts', ppl: 'No aplica' },
    { label: 'Tercera Clase', article: 'Art. 388', sbu: '40% SBU', pts: '-7,5 pts', ppl: 'No aplica' },
    { label: 'Cuarta Clase', article: 'Art. 389', sbu: '30% SBU', pts: '-6 pts', ppl: 'No aplica' },
    { label: 'Quinta Clase', article: 'Art. 390', sbu: '15% SBU', pts: '-4,5 pts*', ppl: 'No aplica' },
    { label: 'Sexta Clase', article: 'Art. 391', sbu: '10% SBU', pts: '-3 pts*', ppl: 'No aplica' },
    { label: 'Séptima Clase', article: 'Art. 392', sbu: '5% SBU', pts: '-1,5 pts*', ppl: 'No aplica' },
  ];

  return (
    <div className="space-y-8">
      {/* Encabezado Editorial con Ilustración Vial Ecuatoriana */}
      <section className="bg-white border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className="text-xs font-semibold text-sky-800 tracking-wide">
            COMPENDIO NORMATIVO EDUCATIVO · ECUADOR
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 text-balance leading-tight">
            Catálogo de Contravenciones de Tránsito según el COIP
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            Consulta la escala oficial de sanciones del Código Orgánico Integral Penal (Artículos 383 al 392) calculadas sobre el Salario Básico Unificado vigente ({formatUSD(sbuValue)}) y envía cualquier infracción directamente al simulador de citaciones.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600">
            <span>{COIP_INFRACTIONS.length} tipificaciones clave</span>
            <span aria-hidden="true">·</span>
            <span>SBU base: <strong className="font-mono text-slate-900">{formatUSD(sbuValue)}</strong></span>
            <span aria-hidden="true">·</span>
            <span>Base licencia: <strong className="font-mono text-slate-900">30 puntos</strong></span>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] bg-slate-900">
          {!bannerError ? (
            <img
              src="/src/assets/images/escena_transito_quito_1796936886614.jpg"
              alt="Ilustración educativa de avenida urbana en Quito con señalización vial y transporte público"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-200 bg-slate-800">
              <Scale className="w-10 h-10 mb-2 text-sky-400" />
              <span className="text-sm font-medium">Seguridad Vial y Normativa COIP</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Tabla Resumen de Clases y Límites de Velocidad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-950">
              Escala General de Contravenciones
            </h2>
            <Scale className="w-4 h-4 text-slate-500" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-2 font-medium">Clase</th>
                  <th className="py-2 px-2 font-medium">Art.</th>
                  <th className="py-2 px-2 font-medium">Multa</th>
                  <th className="py-2 pl-2 font-medium text-right">Puntos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {summaryRows.map((row) => (
                  <tr key={row.article}>
                    <td className="py-2 pr-2 font-medium text-slate-900">{row.label}</td>
                    <td className="py-2 px-2 font-mono text-slate-600">{row.article}</td>
                    <td className="py-2 px-2 font-mono text-slate-800">{row.sbu}</td>
                    <td className="py-2 pl-2 font-mono text-right text-slate-800">{row.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            * Nota: El texto original del COIP contempla reducción de puntos en 5ª–7ª clase; la reforma a la LOTTTSV (2021) eliminó la pérdida de puntos para infracciones leves manteniendo la multa económica.
          </p>
        </section>

        <section className="lg:col-span-7 bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-950">
              Límites de Velocidad y Rangos Moderados (Art. 191 Reglamento LOTTTSV)
            </h2>
            <Gauge className="w-4 h-4 text-slate-500" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-medium">Tipo de Vehículo</th>
                  <th className="py-2 px-2 font-medium">Urbana (Moderado)</th>
                  <th className="py-2 px-2 font-medium">Perimetral (Moderado)</th>
                  <th className="py-2 pl-2 font-medium">Carretera (Moderado)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SPEED_LIMIT_TABLE.map((row) => (
                  <tr key={row.vehicleType}>
                    <td className="py-2.5 pr-3 font-medium text-slate-900">{row.vehicleType}</td>
                    <td className="py-2.5 px-2 font-mono text-slate-800">
                      <span className="font-semibold">{row.urbanLimit}</span>
                      <span className="block text-[11px] text-slate-500">{row.urbanModerate}</span>
                    </td>
                    <td className="py-2.5 px-2 font-mono text-slate-800">
                      <span className="font-semibold">{row.perimeterLimit}</span>
                      <span className="block text-[11px] text-slate-500">{row.perimeterModerate}</span>
                    </td>
                    <td className="py-2.5 pl-2 font-mono text-slate-800">
                      <span className="font-semibold">{row.highwayLimit}</span>
                      <span className="block text-[11px] text-slate-500">{row.highwayModerate}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Dentro del rango moderado aplica el <strong>Art. 389 num. 6 (30% SBU, -6 pts)</strong>. Superar el rango moderado configura contravención de Primera Clase: <strong>Art. 386 num. 3 (3 días PPL, 1 SBU, -10 pts)</strong>.
          </p>
        </section>
      </div>

      {/* Buscador y Listado Completo */}
      <section className="bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar artículo, palabra clave o conducta..."
              className="w-full border border-slate-300 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CLASSES.map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setActiveClass(cls)}
                className={`px-2.5 py-1 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeClass === cls
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No hay artículos que coincidan con tu búsqueda.
            </div>
          ) : (
            filtered.map((inf: CoipInfraction) => {
              const fine = (inf.sbuPercentage / 100) * sbuValue;
              return (
                <div
                  key={inf.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-sky-800">
                        {inf.article} · {inf.numeral}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-700">{inf.classLabel}</span>
                      {inf.prisonDays > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-red-700">
                            Pena privativa de libertad: {inf.prisonRangeLabel ?? `${inf.prisonDays} días`}
                          </span>
                        </>
                      )}
                      {inf.vehicleRetention && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-amber-800">Retención vehicular</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-950">
                      {inf.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{inf.legalText}</p>
                  </div>

                  <div className="flex flex-wrap lg:flex-col lg:items-end justify-between gap-3 shrink-0">
                    <div className="lg:text-right">
                      <span className="font-mono text-sm font-bold text-slate-950">
                        {inf.sbuPercentage > 0 ? formatUSD(fine) : 'Especial / Juez'}
                      </span>
                      <span className="block font-mono text-[11px] text-slate-500">
                        {inf.sbuPercentage > 0 ? `${inf.sbuPercentage}% SBU` : 'Art. 383–384'} ·{' '}
                        {inf.pointsDeducted > 0 ? `-${inf.pointsDeducted} pts` : '0 pts'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSimulateInfraction(inf.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-sky-700 text-sky-800 hover:bg-sky-700 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Simular esta infracción</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
