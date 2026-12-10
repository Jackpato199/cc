import React, { useMemo, useState } from 'react';
import {
  Printer,
  BookmarkPlus,
  RotateCcw,
  Search,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  Scale,
  FileText,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CitationFormData,
  CoipInfraction,
  ContraventionClass,
  ServiceType,
} from '../types/coip';
import {
  CASE_STUDY_PRESETS,
  COIP_INFRACTIONS,
  CONTROL_ENTITIES,
  ECUADOR_PROVINCES,
  LICENSE_TYPES,
} from '../data/coipData';
import {
  formatUSD,
  generateSampleCedula,
  validateEcuadorianCedula,
  validateEcuadorianPlate,
} from '../utils/validators';
import { PrintableCitation } from './PrintableCitation';

interface SimulatorWorkspaceProps {
  formData: CitationFormData;
  onChange: (updated: CitationFormData) => void;
  onReset: () => void;
  onSaveCitation: () => void;
  sbuValue: number;
  onSbuChange: (val: number) => void;
  applyLottv2021PointsRule: boolean;
  onToggleLottv2021: (val: boolean) => void;
  saveFeedback: string | null;
}

const CLASS_FILTERS: ('Todas' | ContraventionClass)[] = [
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

export const SimulatorWorkspace: React.FC<SimulatorWorkspaceProps> = ({
  formData,
  onChange,
  onReset,
  onSaveCitation,
  sbuValue,
  onSbuChange,
  applyLottv2021PointsRule,
  onToggleLottv2021,
  saveFeedback,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'Todas' | ContraventionClass>('Todas');
  const [previewTab, setPreviewTab] = useState<'boleta' | 'analisis'>('boleta');

  const selectedInfraction: CoipInfraction = useMemo(
    () =>
      COIP_INFRACTIONS.find((i) => i.id === formData.infractionId) ?? COIP_INFRACTIONS[0],
    [formData.infractionId],
  );

  const filteredInfractions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COIP_INFRACTIONS.filter((inf) => {
      const matchesClass = classFilter === 'Todas' || inf.classLabel === classFilter;
      if (!matchesClass) return false;
      if (!q) return true;
      return (
        inf.title.toLowerCase().includes(q) ||
        inf.article.toLowerCase().includes(q) ||
        inf.legalText.toLowerCase().includes(q) ||
        inf.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, classFilter]);

  const cedulaValidation = useMemo(() => {
    if (formData.documentType !== 'Cédula') {
      return { valid: formData.driverId.trim().length >= 5, message: 'Pasaporte alfanumérico.' };
    }
    return validateEcuadorianCedula(formData.driverId);
  }, [formData.documentType, formData.driverId]);

  const plateValidation = useMemo(
    () => validateEcuadorianPlate(formData.plate),
    [formData.plate],
  );

  const updateField = <K extends keyof CitationFormData>(
    key: K,
    value: CitationFormData[K],
  ) => {
    onChange({ ...formData, [key]: value });
  };

  const handleProvinceChange = (provinceName: string) => {
    const found = ECUADOR_PROVINCES.find((p) => p.name === provinceName);
    onChange({
      ...formData,
      province: provinceName,
      canton: found ? found.capital : formData.canton,
    });
  };

  const handleLoadPreset = (presetId: string) => {
    const preset = CASE_STUDY_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    onChange({
      ...formData,
      ...preset.formData,
    });
  };

  const fineAmount = (selectedInfraction.sbuPercentage / 100) * sbuValue;
  const effectivePoints =
    applyLottv2021PointsRule && selectedInfraction.pointsAffectedByLottv2021
      ? 0
      : formData.licenseType === 'SIN'
        ? 0
        : selectedInfraction.pointsDeducted;
  const remainingPoints = Math.max(0, formData.currentPoints - effectivePoints);

  return (
    <div className="space-y-6">
      {/* Barra de Casos Prácticos y Parámetros de Cálculo (sin saturar la cabecera principal) */}
      <section className="no-print bg-white border border-slate-200 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-lg sm:text-xl font-bold text-slate-950 text-balance">
            Simulador Interactivo de Boleta de Citación (COIP)
          </h1>
          <p className="text-sm text-slate-600">
            Completa los campos o carga un caso práctico para observar cómo varía la tipificación, multa en SBU y saldo de puntos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 px-3 py-1.5">
            <SlidersHorizontal className="w-4 h-4 text-slate-500 shrink-0" />
            <label htmlFor="sbu-select" className="text-xs font-medium text-slate-700 whitespace-nowrap">
              SBU Base:
            </label>
            <select
              id="sbu-select"
              value={sbuValue}
              onChange={(e) => onSbuChange(Number(e.target.value))}
              className="bg-transparent text-xs font-mono font-semibold text-slate-950 focus:outline-none cursor-pointer"
            >
              <option value={460}>$460.00 (2024)</option>
              <option value={470}>$470.00 (2025)</option>
              <option value={482}>$482.00 (Ref. 2026)</option>
              <option value={500}>$500.00 (Práctica)</option>
            </select>
          </div>

          <label className="flex items-center gap-2 border border-slate-200 bg-slate-50 px-3 py-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={applyLottv2021PointsRule}
              onChange={(e) => onToggleLottv2021(e.target.checked)}
              className="accent-sky-700 rounded"
            />
            <span className="text-xs font-medium text-slate-700 whitespace-nowrap">
              Aplicar reforma LOTTTSV 2021 (sin puntos en 5ª–7ª)
            </span>
          </label>
        </div>
      </section>

      {/* Selector rápido de Casos Prácticos */}
      <section className="no-print bg-white border border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-slate-700 tracking-wide">
            Cargar caso práctico guiado
          </span>
          <span className="text-xs text-slate-500">
            5 escenarios reales de estudio · Haz clic para poblar el formulario
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-2.5">
          {CASE_STUDY_PRESETS.map((preset) => {
            const isActive = formData.infractionId === preset.formData.infractionId &&
              formData.plate === preset.formData.plate;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleLoadPreset(preset.id)}
                className={`text-left p-3 border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-sky-700 bg-sky-50/70'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-white'
                }`}
              >
                <div className="text-xs font-semibold text-slate-900 line-clamp-1">
                  {preset.title}
                </div>
                <div className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-snug">
                  {preset.summary}
                </div>
                <div className="text-[11px] text-slate-500 mt-1.5 font-medium">
                  Nivel: {preset.difficulty}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Zone Sandbox: Izquierda Formulario / Derecha Vista Previa en Vivo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ZONA IZQUIERDA: FORMULARIO ESTRUCTURADO */}
        <div className="no-print lg:col-span-6 bg-white border border-slate-200 divide-y divide-slate-200">
          {/* Bloque 1: Jurisdicción y Entidad */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-950">
                01. Entidad de Control y Lugar de la Infracción
              </h2>
              <span className="font-mono text-xs text-slate-500">{formData.folio}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Entidad Competente (Simulada)
                </label>
                <select
                  value={formData.entityId}
                  onChange={(e) =>
                    updateField('entityId', e.target.value as CitationFormData['entityId'])
                  }
                  className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                >
                  {CONTROL_ENTITIES.map((ent) => (
                    <option key={ent.id} value={ent.id}>
                      {ent.name} — {ent.jurisdiction}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Provincia
                </label>
                <select
                  value={formData.province}
                  onChange={(e) => handleProvinceChange(e.target.value)}
                  className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                >
                  {ECUADOR_PROVINCES.map((prov) => (
                    <option key={prov.name} value={prov.name}>
                      {prov.name} (Placa {prov.plateLetter})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Cantón
                </label>
                <input
                  type="text"
                  value={formData.canton}
                  onChange={(e) => updateField('canton', e.target.value)}
                  placeholder="Ej. Quito"
                  className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Fecha
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => updateField('date', e.target.value)}
                  className="w-full border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Hora
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => updateField('time', e.target.value)}
                  className="w-full border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Dirección exacta / Intersección / Kilómetro
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  placeholder="Ej. Av. 10 de Agosto y Av. Patria, sentido norte-sur"
                  className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Agente Simulado
                </label>
                <input
                  type="text"
                  value={formData.agentName}
                  onChange={(e) => updateField('agentName', e.target.value)}
                  placeholder="Nombre del agente"
                  className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Código del Agente
                </label>
                <input
                  type="text"
                  value={formData.agentCode}
                  onChange={(e) => updateField('agentCode', e.target.value)}
                  placeholder="Ej. AMT-4082"
                  className="w-full border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bloque 2: Datos del Conductor */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-950">
                02. Datos del Conductor (Ficticios para Práctica)
              </h2>
              <button
                type="button"
                onClick={() => updateField('driverId', generateSampleCedula('17'))}
                className="text-xs font-medium text-sky-700 hover:text-sky-900 underline underline-offset-2 cursor-pointer"
              >
                Generar cédula válida de ejemplo
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tipo de Documento
                </label>
                <select
                  value={formData.documentType}
                  onChange={(e) =>
                    updateField('documentType', e.target.value as 'Cédula' | 'Pasaporte')
                  }
                  className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                >
                  <option value="Cédula">Cédula de Ciudadanía (Ecuador)</option>
                  <option value="Pasaporte">Pasaporte</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Número de {formData.documentType}
                </label>
                <input
                  type="text"
                  maxLength={formData.documentType === 'Cédula' ? 10 : 18}
                  value={formData.driverId}
                  onChange={(e) => updateField('driverId', e.target.value)}
                  className="w-full border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 focus:border-sky-700 focus:outline-none"
                />
                <div
                  className={`flex items-center gap-1.5 mt-1 text-[11px] ${
                    cedulaValidation.valid ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {cedulaValidation.valid ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{cedulaValidation.message}</span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nombres y Apellidos del Conductor
                </label>
                <input
                  type="text"
                  value={formData.driverName}
                  onChange={(e) => updateField('driverName', e.target.value)}
                  placeholder="Ej. Mateo Alejandro Cevallos Paredes"
                  className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Categoría de Licencia (ANT)
                </label>
                <select
                  value={formData.licenseType}
                  onChange={(e) => updateField('licenseType', e.target.value)}
                  className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                >
                  {LICENSE_TYPES.map((lic) => (
                    <option key={lic.code} value={lic.code}>
                      {lic.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-700">
                    Puntos actuales previos
                  </label>
                  <span className="font-mono text-xs font-semibold text-slate-900">
                    {formData.currentPoints} / 30 pts
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={0.5}
                  value={formData.currentPoints}
                  onChange={(e) => updateField('currentPoints', Number(e.target.value))}
                  className="w-full accent-sky-700 cursor-pointer mt-1.5"
                />
              </div>
            </div>
          </div>

          {/* Bloque 3: Vehículo */}
          <div className="p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-slate-950">
              03. Identificación del Vehículo
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Placa Vehicular
                </label>
                <input
                  type="text"
                  maxLength={8}
                  value={formData.plate}
                  onChange={(e) => updateField('plate', e.target.value.toUpperCase())}
                  placeholder="PBA-1234"
                  className="w-full border border-slate-300 px-3 py-2 text-sm font-mono uppercase text-slate-900 focus:border-sky-700 focus:outline-none"
                />
                <div
                  className={`flex items-center gap-1.5 mt-1 text-[11px] ${
                    plateValidation.valid ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {plateValidation.valid ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{plateValidation.message}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tipo de Servicio
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => updateField('serviceType', e.target.value as ServiceType)}
                  className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                >
                  <option value="Particular">Particular</option>
                  <option value="Transporte Público">Transporte Público</option>
                  <option value="Comercial / Carga">Comercial / Carga</option>
                  <option value="Estatal / Oficial">Estatal / Oficial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Marca
                </label>
                <input
                  type="text"
                  value={formData.vehicleBrand}
                  onChange={(e) => updateField('vehicleBrand', e.target.value)}
                  placeholder="Ej. Chevrolet"
                  className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Modelo
                </label>
                <input
                  type="text"
                  value={formData.vehicleModel}
                  onChange={(e) => updateField('vehicleModel', e.target.value)}
                  placeholder="Ej. Sail / Tucson"
                  className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Año
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={formData.vehicleYear}
                  onChange={(e) => updateField('vehicleYear', e.target.value)}
                  placeholder="2022"
                  className="w-full border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Color
                </label>
                <input
                  type="text"
                  value={formData.vehicleColor}
                  onChange={(e) => updateField('vehicleColor', e.target.value)}
                  placeholder="Ej. Gris Plata"
                  className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bloque 4: Tipificación COIP */}
          <div className="p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-slate-950">
              04. Tipificación de la Infracción (Arts. 383–392 COIP)
            </h2>

            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por palabra clave o artículo (ej. celular, 389, velocidad, cinturón)..."
                  className="w-full border border-slate-300 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CLASS_FILTERS.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setClassFilter(cls)}
                    className={`px-2.5 py-1 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      classFilter === cls
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              <div className="border border-slate-200 max-h-64 overflow-y-auto divide-y divide-slate-200">
                {filteredInfractions.length === 0 ? (
                  <div className="p-4 text-xs text-slate-500 text-center">
                    No se encontraron infracciones con ese filtro.
                  </div>
                ) : (
                  filteredInfractions.map((inf) => {
                    const selected = inf.id === formData.infractionId;
                    const multAmount = (inf.sbuPercentage / 100) * sbuValue;
                    return (
                      <button
                        key={inf.id}
                        type="button"
                        onClick={() => updateField('infractionId', inf.id)}
                        className={`w-full text-left p-3 transition-colors cursor-pointer ${
                          selected ? 'bg-sky-50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-950">
                            {inf.article} ({inf.numeral}) — {inf.title}
                          </span>
                          <span className="font-mono text-xs font-semibold text-sky-800 whitespace-nowrap shrink-0">
                            {inf.sbuPercentage > 0 ? formatUSD(multAmount) : 'Especial'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1 flex flex-wrap items-center gap-1.5">
                          <span>{inf.classLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {inf.sbuPercentage > 0 ? `${inf.sbuPercentage}% SBU` : 'Sin multa fija'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {inf.pointsDeducted > 0 ? `-${inf.pointsDeducted} pts COIP` : '0 pts'}
                          </span>
                          {inf.prisonDays > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-red-700 font-medium">
                                PPL {inf.prisonDays}+ días
                              </span>
                            </>
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Campos dinámicos contextuales */}
              {selectedInfraction.requiresSpeedInputs && (
                <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-200 p-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Velocidad medida (km/h)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={250}
                      value={formData.measuredSpeed ?? 65}
                      onChange={(e) => updateField('measuredSpeed', Number(e.target.value))}
                      className="w-full border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Límite de la vía (km/h)
                    </label>
                    <input
                      type="number"
                      min={20}
                      max={120}
                      value={formData.speedLimit ?? 50}
                      onChange={(e) => updateField('speedLimit', Number(e.target.value))}
                      className="w-full border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                    />
                  </div>
                </div>
              )}

              {selectedInfraction.requiresAlcoholInput && (
                <div className="bg-slate-50 border border-slate-200 p-3">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nivel de alcohol medido (g/L en sangre)
                  </label>
                  <input
                    type="number"
                    step={0.05}
                    min={0.1}
                    max={4.0}
                    value={formData.alcoholLevel ?? 0.55}
                    onChange={(e) => updateField('alcoholLevel', Number(e.target.value))}
                    className="w-full border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-mono"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Bloque 5: Observaciones y Firma */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-950">
                05. Relato de los Hechos y Constancia
              </h2>
              <button
                type="button"
                onClick={() => updateField('observations', selectedInfraction.exampleScenario)}
                className="text-xs font-medium text-sky-700 hover:text-sky-900 underline underline-offset-2 cursor-pointer"
              >
                Insertar relato sugerido
              </button>
            </div>

            <textarea
              rows={3}
              value={formData.observations}
              onChange={(e) => updateField('observations', e.target.value)}
              placeholder="Describa las circunstancias de tiempo, modo y lugar observadas..."
              className="w-full border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
            />

            <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.driverRefusedToSign}
                onChange={(e) => updateField('driverRefusedToSign', e.target.checked)}
                className="accent-sky-700"
              />
              <span>Registrar que el conductor se negó a firmar (la citación mantiene validez)</span>
            </label>
          </div>
        </div>

        {/* ZONA DERECHA: VISTA PREVIA EN VIVO + ANÁLISIS JURÍDICO */}
        <div className="lg:col-span-6 lg:sticky lg:top-6 space-y-4">
          {/* Toolbar de Vista Previa */}
          <div className="no-print bg-white border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setPreviewTab('boleta')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  previewTab === 'boleta'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Vista Boleta</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('analisis')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  previewTab === 'analisis'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Análisis Legal COIP</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onReset}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
              <button
                type="button"
                onClick={onSaveCitation}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                <span>Guardar</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-sky-700 text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir</span>
              </button>
            </div>
          </div>

          {saveFeedback && (
            <div className="no-print bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{saveFeedback}</span>
            </div>
          )}

          {/* Contenido de la Vista Previa o Análisis */}
          {previewTab === 'boleta' ? (
            <PrintableCitation
              data={formData}
              infraction={selectedInfraction}
              sbuValue={sbuValue}
              applyLottv2021PointsRule={applyLottv2021PointsRule}
              compact
            />
          ) : (
            <div className="no-print bg-white border border-slate-200 p-6 space-y-5">
              <div className="border-b border-slate-200 pb-4">
                <p className="text-xs font-medium text-sky-800">
                  Ficha Pedagógica de Normativa Ecuatoriana
                </p>
                <h3 className="font-display text-lg font-bold text-slate-950 mt-1">
                  {selectedInfraction.article} ({selectedInfraction.numeral}) ·{' '}
                  {selectedInfraction.classLabel}
                </h3>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                  {selectedInfraction.legalText}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-slate-200 p-4 space-y-1">
                  <span className="text-xs text-slate-500">Cálculo Económico</span>
                  <p className="font-mono text-xl font-bold text-slate-950">
                    {selectedInfraction.sbuPercentage > 0
                      ? formatUSD(fineAmount)
                      : 'Determinación Judicial'}
                  </p>
                  <p className="text-xs text-slate-600">
                    {selectedInfraction.sbuPercentage}% del SBU vigente ({formatUSD(sbuValue)})
                  </p>
                </div>

                <div className="border border-slate-200 p-4 space-y-1">
                  <span className="text-xs text-slate-500">Impacto en Licencia</span>
                  <p className="font-mono text-xl font-bold text-slate-950">
                    {remainingPoints} / 30 pts restantes
                  </p>
                  <p className="text-xs text-slate-600">
                    Reducción aplicada: -{effectivePoints} puntos
                  </p>
                </div>
              </div>

              {selectedInfraction.pointsAffectedByLottv2021 && (
                <div className="bg-sky-50 border border-sky-200 p-4 text-xs text-sky-950 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold">
                    <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
                    <span>Nota sobre la Reforma a la LOTTTSV (Agosto 2021)</span>
                  </div>
                  <p className="leading-relaxed">
                    El texto original del COIP establece una reducción de{' '}
                    <strong>{selectedInfraction.pointsDeducted} puntos</strong> para esta clase de
                    contravención. Sin embargo, tras la reforma de la Ley Orgánica de Transporte
                    Terrestre (Art. 98, R.O. 512), en la práctica administrativa se eliminó la
                    reducción de puntos en infracciones leves de quinta, sexta y séptima clase
                    (manteniéndose la multa económica). Puedes alternar esta regla arriba para
                    comparar ambos criterios en clase.
                  </p>
                </div>
              )}

              {remainingPoints === 0 && (
                <div className="bg-red-50 border border-red-200 p-4 text-xs text-red-950 space-y-1">
                  <p className="font-semibold">
                    Alerta Académica: Pérdida total de puntos (0 / 30)
                  </p>
                  <p className="leading-relaxed">
                    Según el Art. 98 de la LOTTTSV, cuando el conductor pierde la totalidad de los
                    30 puntos, su licencia es suspendida por 60 días y deberá aprobar un curso de
                    recuperación de puntos en escuelas autorizadas.
                  </p>
                </div>
              )}

              <div className="border-t border-slate-200 pt-4 space-y-2">
                <h4 className="text-xs font-semibold text-slate-700">
                  Procedimiento de Impugnación (Art. 644 COIP)
                </h4>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li>
                    El presunto contraventor cuenta con <strong>3 días término</strong> desde la
                    notificación para presentar la impugnación escrita ante el Juez de Tránsito.
                  </li>
                  <li>
                    Si no se impugna dentro de los 3 días, se entiende aceptada voluntariamente y
                    se procede al cobro de la multa y registro de puntos.
                  </li>
                  <li>
                    La sentencia que imponga únicamente multa pecuniaria no admite recurso de
                    apelación (causa ejecutoria).
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
