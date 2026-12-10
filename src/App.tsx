import React, { useEffect, useState } from 'react';
import {
  CitationFormData,
  QuizAttempt,
  SavedCitation,
} from './types/coip';
import { DEFAULT_SBU_USD } from './data/coipData';
import { generateFolioNumber, generateSampleCedula } from './utils/validators';
import { SimulatorWorkspace } from './components/SimulatorWorkspace';
import { PrintHistoryView } from './components/PrintHistoryView';
import { CatalogView } from './components/CatalogView';
import { QuizView } from './components/QuizView';

type ActiveView = 'simulator' | 'print' | 'catalog' | 'quiz';

const STORAGE_CITATIONS_KEY = 'coip_ec_saved_citations_v1';
const STORAGE_QUIZ_KEY = 'coip_ec_quiz_attempts_v1';

function createInitialCitation(): CitationFormData {
  const today = new Date().toISOString().split('T')[0];
  return {
    folio: generateFolioNumber(),
    entityId: 'AMT_UIO',
    province: 'Pichincha',
    canton: 'Quito',
    date: today,
    time: '09:30',
    location: 'Av. Amazonas y Av. Naciones Unidas, sentido norte-sur',
    agentCode: 'AMT-4082',
    agentName: 'Subinsp. Andrés Villacís Torres',
    documentType: 'Cédula',
    driverId: generateSampleCedula('17'),
    driverName: 'Mateo Alejandro Cevallos Paredes',
    licenseType: 'B',
    currentPoints: 30,
    plate: 'PBA-4821',
    vehicleBrand: 'Kia',
    vehicleModel: 'Rio Sedan',
    vehicleYear: '2022',
    vehicleColor: 'Gris Plata',
    serviceType: 'Particular',
    infractionId: 'coip-391-12',
    measuredSpeed: 108,
    speedLimit: 90,
    alcoholLevel: 0.52,
    observations:
      'Durante control preventivo en intersección semaforizada, se observa al conductor manipulando directamente un teléfono celular sin dispositivo manos libres mientras el vehículo se encontraba en marcha.',
    driverRefusedToSign: false,
  };
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('simulator');
  const [formData, setFormData] = useState<CitationFormData>(createInitialCitation);
  const [sbuValue, setSbuValue] = useState<number>(DEFAULT_SBU_USD);
  const [applyLottv2021PointsRule, setApplyLottv2021PointsRule] = useState<boolean>(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const [savedCitations, setSavedCitations] = useState<SavedCitation[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CITATIONS_KEY);
      return raw ? (JSON.parse(raw) as SavedCitation[]) : [];
    } catch {
      return [];
    }
  });

  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_QUIZ_KEY);
      return raw ? (JSON.parse(raw) as QuizAttempt[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CITATIONS_KEY, JSON.stringify(savedCitations));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedCitations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_QUIZ_KEY, JSON.stringify(quizAttempts));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [quizAttempts]);

  const handleNewCitation = () => {
    setFormData(createInitialCitation());
    setActiveView('simulator');
    setSaveFeedback(null);
  };

  const handleSaveCitation = () => {
    const record: SavedCitation = {
      id: `cit-${Date.now()}`,
      savedAt: new Date().toISOString(),
      sbuValue,
      data: { ...formData },
    };
    setSavedCitations((prev) => [record, ...prev].slice(0, 25));
    setSaveFeedback(`Boleta ${formData.folio} guardada en el historial local.`);
    setTimeout(() => setSaveFeedback(null), 3500);
  };

  const handleLoadCitation = (saved: SavedCitation) => {
    setFormData(saved.data);
    setSbuValue(saved.sbuValue);
    setActiveView('simulator');
  };

  const handleDeleteCitation = (id: string) => {
    setSavedCitations((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSimulateInfraction = (infractionId: string) => {
    setFormData((prev) => ({
      ...prev,
      infractionId,
    }));
    setActiveView('simulator');
  };

  const handleRecordQuizAttempt = (attempt: QuizAttempt) => {
    setQuizAttempts((prev) => [attempt, ...prev].slice(0, 20));
  };

  const navItems: { id: ActiveView; label: string }[] = [
    { id: 'simulator', label: 'Simulador' },
    { id: 'print', label: 'Vista Imprimible' },
    { id: 'catalog', label: 'Catálogo COIP' },
    { id: 'quiz', label: 'Evaluación Quiz' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Barra superior estricta de 3 zonas */}
      <header className="no-print bg-white border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#simulador"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('simulator');
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            Simulador Vial COIP
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-sky-700 text-slate-950 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleNewCitation}
              className="px-4 py-2 text-xs font-semibold bg-sky-700 text-white hover:bg-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Nueva Citación
            </button>
          </div>
        </div>

        {/* Navegación móvil compacta */}
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-slate-200 px-4 flex items-center gap-5 overflow-x-auto text-xs font-medium"
        >
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`py-2.5 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-sky-700 text-slate-950 font-semibold'
                    : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeView === 'simulator' && (
          <SimulatorWorkspace
            formData={formData}
            onChange={setFormData}
            onReset={handleNewCitation}
            onSaveCitation={handleSaveCitation}
            sbuValue={sbuValue}
            onSbuChange={setSbuValue}
            applyLottv2021PointsRule={applyLottv2021PointsRule}
            onToggleLottv2021={setApplyLottv2021PointsRule}
            saveFeedback={saveFeedback}
          />
        )}

        {activeView === 'print' && (
          <PrintHistoryView
            currentData={formData}
            sbuValue={sbuValue}
            applyLottv2021PointsRule={applyLottv2021PointsRule}
            savedCitations={savedCitations}
            onLoadCitation={handleLoadCitation}
            onDeleteCitation={handleDeleteCitation}
            onBackToSimulator={() => setActiveView('simulator')}
          />
        )}

        {activeView === 'catalog' && (
          <CatalogView
            sbuValue={sbuValue}
            onSimulateInfraction={handleSimulateInfraction}
          />
        )}

        {activeView === 'quiz' && (
          <QuizView
            attempts={quizAttempts}
            onRecordAttempt={handleRecordQuizAttempt}
          />
        )}
      </main>

      {/* Pie de página sobrio */}
      <footer className="no-print border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Simulador Vial COIP · Herramienta educativa sobre contravenciones de tránsito del Ecuador (Arts. 383–392 y Art. 644 COIP).
          </span>
          <span>Uso estrictamente académico · Las boletas generadas no tienen validez legal.</span>
        </div>
      </footer>
    </div>
  );
}
