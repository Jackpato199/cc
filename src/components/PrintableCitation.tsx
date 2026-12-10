import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, Lock, Car } from 'lucide-react';
import { CitationFormData, CoipInfraction } from '../types/coip';
import { CONTROL_ENTITIES } from '../data/coipData';
import { formatUSD } from '../utils/validators';

interface PrintableCitationProps {
  data: CitationFormData;
  infraction: CoipInfraction;
  sbuValue: number;
  applyLottv2021PointsRule: boolean;
  compact?: boolean;
}

function DeterministicBarcode({ seed }: { seed: string }) {
  const bars: number[] = [];
  for (let i = 0; i < 42; i++) {
    const code = seed.charCodeAt(i % seed.length) + i * 7;
    bars.push((code % 3) + 1);
  }
  let x = 0;
  return (
    <svg viewBox="0 0 130 32" className="h-8 w-36 text-slate-900" aria-label="Código de barras simulado">
      {bars.map((w, idx) => {
        const currentX = x;
        x += w + (idx % 2 === 0 ? 1 : 2);
        return idx % 2 === 0 ? (
          <rect key={idx} x={currentX} y={0} width={w} height={26} fill="currentColor" />
        ) : null;
      })}
    </svg>
  );
}

function DeterministicQr({ seed }: { seed: string }) {
  const cells: boolean[] = [];
  for (let i = 0; i < 64; i++) {
    const row = Math.floor(i / 8);
    const col = i % 8;
    const isCorner =
      (row < 3 && col < 3) || (row < 3 && col > 4) || (row > 4 && col < 3);
    if (isCorner) {
      cells.push(true);
    } else {
      const charCode = seed.charCodeAt(i % seed.length);
      cells.push(((charCode + i * 13) % 5) < 2);
    }
  }

  return (
    <svg viewBox="0 0 80 80" className="h-16 w-16 text-slate-900" aria-label="Código de verificación simulado">
      <rect x="0" y="0" width="80" height="80" fill="#ffffff" />
      {cells.map((filled, idx) => {
        if (!filled) return null;
        const row = Math.floor(idx / 8);
        const col = idx % 8;
        return (
          <rect
            key={idx}
            x={col * 10 + 1}
            y={row * 10 + 1}
            width="8"
            height="8"
            fill="currentColor"
          />
        );
      })}
    </svg>
  );
}

export const PrintableCitation: React.FC<PrintableCitationProps> = ({
  data,
  infraction,
  sbuValue,
  applyLottv2021PointsRule,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  const entity =
    CONTROL_ENTITIES.find((e) => e.id === data.entityId) ?? CONTROL_ENTITIES[0];

  const fineAmount = (infraction.sbuPercentage / 100) * sbuValue;
  const effectivePointsDeducted =
    applyLottv2021PointsRule && infraction.pointsAffectedByLottv2021
      ? 0
      : data.licenseType === 'SIN'
        ? 0
        : infraction.pointsDeducted;
  const remainingPoints = Math.max(0, data.currentPoints - effectivePointsDeducted);

  return (
    <article
      className={`bg-white text-slate-900 border border-slate-300 shadow-sm print-only-container ${
        compact ? 'p-5 sm:p-6 text-xs' : 'p-8 sm:p-10 text-sm'
      }`}
    >
      {/* Banda superior de advertencia académica */}
      <div className="border border-slate-300 bg-slate-100 px-3 py-1.5 mb-5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-700">
        <span>BOLETA DE SIMULACIÓN ACADÉMICA · USO DIDÁCTICO EXCLUSIVO</span>
        <span className="font-mono">SIN VALIDEZ LEGAL NI COACTIVA</span>
      </div>

      {/* Cabecera Institucional */}
      <header className="flex items-start justify-between gap-4 pb-4 border-b-2 border-slate-900">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 shrink-0 border border-slate-200 bg-white flex items-center justify-center overflow-hidden">
            {!imgError ? (
              <img
                src="/src/assets/images/emblema_vial_ecuador_1796936886133.jpg"
                alt="Emblema educativo de seguridad vial del Ecuador"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain p-0.5"
              />
            ) : (
              <ShieldCheck className="w-7 h-7 text-slate-800" />
            )}
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-wide text-slate-500">
              REPÚBLICA DEL ECUADOR · PRÁCTICA NORMATIVA COIP
            </p>
            <h2 className="font-display font-bold text-slate-950 text-base sm:text-lg leading-tight mt-0.5">
              {entity.name}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{entity.jurisdiction}</p>
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-[11px] text-slate-500 font-medium">N.º Boleta Simulada</p>
          <p className="font-mono font-semibold text-sm sm:text-base text-slate-950 tracking-tight">
            {data.folio}
          </p>
          <div className="mt-1.5 flex justify-end">
            <DeterministicBarcode seed={data.folio} />
          </div>
        </div>
      </header>

      {/* Sección 1: Fecha, Lugar y Jurisdicción */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 py-3.5 border-b border-slate-200">
        <div>
          <span className="block text-[11px] text-slate-500">Fecha de emisión</span>
          <span className="font-mono font-medium text-slate-900">{data.date || '—'}</span>
        </div>
        <div>
          <span className="block text-[11px] text-slate-500">Hora</span>
          <span className="font-mono font-medium text-slate-900">{data.time || '—'}</span>
        </div>
        <div>
          <span className="block text-[11px] text-slate-500">Provincia</span>
          <span className="font-medium text-slate-900">{data.province || '—'}</span>
        </div>
        <div>
          <span className="block text-[11px] text-slate-500">Cantón</span>
          <span className="font-medium text-slate-900">{data.canton || '—'}</span>
        </div>
        <div className="col-span-2 sm:col-span-4">
          <span className="block text-[11px] text-slate-500">Lugar exacto / Intersección / Kilómetro</span>
          <span className="font-medium text-slate-900">
            {data.location || 'No especificado en la simulación'}
          </span>
        </div>
      </section>

      {/* Sección 2: Datos del Conductor y Vehículo */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-3.5 border-b border-slate-200">
        <div className="space-y-2">
          <h3 className="text-[11px] font-semibold text-slate-500 tracking-wide">
            01. IDENTIFICACIÓN DEL CONDUCTOR (FICTICIO)
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2">
              <span className="block text-[11px] text-slate-500">Apellidos y Nombres</span>
              <span className="font-semibold text-slate-900">
                {data.driverName || 'Conductor no especificado'}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">{data.documentType}</span>
              <span className="font-mono font-medium text-slate-900">
                {data.driverId || '0000000000'}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">Categoría de Licencia</span>
              <span className="font-mono font-medium text-slate-900">
                {data.licenseType === 'SIN' ? 'Sin Licencia' : `Tipo ${data.licenseType}`}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2 sm:border-l sm:border-slate-200 sm:pl-6">
          <h3 className="text-[11px] font-semibold text-slate-500 tracking-wide">
            02. DATOS DEL VEHÍCULO
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="block text-[11px] text-slate-500">Placa Vehicular</span>
              <span className="font-mono font-bold text-slate-950 text-sm tracking-wider">
                {data.plate ? data.plate.toUpperCase() : 'AAA-0000'}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">Servicio</span>
              <span className="font-medium text-slate-900">{data.serviceType}</span>
            </div>
            <div className="col-span-2">
              <span className="block text-[11px] text-slate-500">Marca / Modelo / Año / Color</span>
              <span className="font-medium text-slate-900">
                {[data.vehicleBrand, data.vehicleModel, data.vehicleYear, data.vehicleColor]
                  .filter(Boolean)
                  .join(' · ') || 'No especificado'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 3: Tipificación Legal COIP */}
      <section className="py-4 border-b border-slate-200 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[11px] font-semibold text-slate-500 tracking-wide">
            03. TIPIFICACIÓN DE LA CONTRAVENCIÓN (COIP)
          </h3>
          <span className="font-mono text-xs font-semibold text-slate-800">
            {infraction.article} · {infraction.numeral} · {infraction.classLabel}
          </span>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
          <p className="font-display font-semibold text-slate-950 text-sm">
            {infraction.title}
          </p>
          <p className="text-slate-700 leading-relaxed text-[12px]">
            “{infraction.legalText}”
          </p>
          {infraction.requiresSpeedInputs && data.measuredSpeed && data.speedLimit && (
            <p className="font-mono text-[11px] text-slate-800 pt-1">
              Medición registrada: {data.measuredSpeed} km/h · Límite de vía: {data.speedLimit} km/h · Exceso: +{Math.max(0, data.measuredSpeed - data.speedLimit)} km/h
            </p>
          )}
          {infraction.requiresAlcoholInput && data.alcoholLevel !== undefined && (
            <p className="font-mono text-[11px] text-slate-800 pt-1">
              Prueba de alcoholemia registrada: {data.alcoholLevel.toFixed(2)} g/L en sangre
            </p>
          )}
        </div>

        {/* Tabla de Sanciones Calculadas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="border border-slate-200 p-2.5">
            <span className="block text-[11px] text-slate-500">Multa Pecuniaria</span>
            <span className="font-mono font-bold text-slate-950 text-sm">
              {infraction.sbuPercentage > 0 ? formatUSD(fineAmount) : 'Según juez'}
            </span>
            <span className="block text-[10px] text-slate-500 font-mono mt-0.5">
              {infraction.sbuPercentage > 0
                ? `${infraction.sbuPercentage}% SBU (${formatUSD(sbuValue)})`
                : 'Sin multa fija SBU'}
            </span>
          </div>

          <div className="border border-slate-200 p-2.5">
            <span className="block text-[11px] text-slate-500">Puntos en Licencia</span>
            <span className="font-mono font-bold text-slate-950 text-sm">
              {effectivePointsDeducted > 0 ? `-${effectivePointsDeducted} pts` : '0 pts'}
            </span>
            <span className="block text-[10px] text-slate-500 font-mono mt-0.5">
              Saldo: {remainingPoints}/30 pts
            </span>
          </div>

          <div className="border border-slate-200 p-2.5">
            <span className="block text-[11px] text-slate-500">Privación de Libertad</span>
            <span className="font-mono font-bold text-slate-950 text-sm flex items-center gap-1">
              {infraction.prisonDays > 0 && <Lock className="w-3.5 h-3.5 text-red-700 shrink-0" />}
              {infraction.prisonRangeLabel
                ? infraction.prisonRangeLabel.split('(')[0].trim()
                : infraction.prisonDays > 0
                  ? `${infraction.prisonDays} días`
                  : 'No aplica'}
            </span>
            <span className="block text-[10px] text-slate-500 mt-0.5">
              {infraction.licenseSuspensionDays
                ? `Suspensión: ${infraction.licenseSuspensionDays} días`
                : 'Art. 383–392 COIP'}
            </span>
          </div>

          <div className="border border-slate-200 p-2.5">
            <span className="block text-[11px] text-slate-500">Medida Vehicular</span>
            <span className="font-medium text-slate-950 text-xs flex items-center gap-1 mt-0.5">
              {infraction.vehicleRetention ? (
                <>
                  <Car className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Retención / Aprehensión</span>
                </>
              ) : (
                <span>Sin retención</span>
              )}
            </span>
          </div>
        </div>

        {infraction.vehicleRetention && infraction.retentionNote && (
          <div className="flex items-start gap-2 text-[11px] text-amber-900 bg-amber-50 border border-amber-200 px-3 py-2">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-700" />
            <span>
              <strong>Medida preventiva:</strong> {infraction.retentionNote}
            </span>
          </div>
        )}
      </section>

      {/* Sección 4: Relato circunstanciado */}
      <section className="py-3.5 border-b border-slate-200">
        <h3 className="text-[11px] font-semibold text-slate-500 tracking-wide mb-1.5">
          04. RELATO CIRCUNSTANCIADO DE LOS HECHOS
        </h3>
        <p className="text-slate-800 leading-relaxed min-h-[3rem]">
          {data.observations || 'Sin observaciones adicionales registradas por el agente.'}
        </p>
      </section>

      {/* Sección 5: Derecho a impugnación y Firmas */}
      <footer className="pt-4 space-y-4">
        <div className="flex items-start justify-between gap-4 bg-slate-50 border border-slate-200 p-3">
          <div className="text-[11px] text-slate-700 leading-relaxed space-y-1">
            <p className="font-semibold text-slate-900">
              Nota de Garantía Constitucional y Plazo de Impugnación (Art. 644 COIP)
            </p>
            <p>
              La persona citada tiene derecho a impugnar la presente boleta dentro del término de{' '}
              <strong>tres (3) días hábiles</strong> contados a partir de su notificación, ante la
              o el juzgador competente de contravenciones de tránsito, adjuntando copia de este
              documento.
            </p>
          </div>
          <div className="shrink-0 border border-slate-200 p-1 bg-white">
            <DeterministicQr seed={data.folio + data.plate} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-6">
          <div className="text-center">
            <div className="border-t border-slate-400 pt-1.5 mx-2">
              <p className="font-semibold text-slate-900 text-xs">
                {data.agentName || 'Agente Civil de Tránsito (Simulado)'}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                Código: {data.agentCode || 'AGT-000'} · {entity.shortName}
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="border-t border-slate-400 pt-1.5 mx-2">
              <p className="font-semibold text-slate-900 text-xs">
                {data.driverRefusedToSign
                  ? 'CONSTANCIA: SE NEGÓ A FIRMAR'
                  : data.driverName || 'Firma del Conductor'}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                {data.documentType}: {data.driverId || '—'} · Notificación en sitio
              </p>
            </div>
          </div>
        </div>
      </footer>
    </article>
  );
};
