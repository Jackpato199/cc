import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  BookOpen,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/coipData';
import { QuizAttempt, QuizQuestion } from '../types/coip';

interface QuizViewProps {
  attempts: QuizAttempt[];
  onRecordAttempt: (attempt: QuizAttempt) => void;
}

type CategoryFilter =
  | 'Todas'
  | 'Tipificación COIP'
  | 'Multas y Puntos'
  | 'Procedimiento e Impugnación'
  | 'Casos Prácticos';

const CATEGORIES: CategoryFilter[] = [
  'Todas',
  'Tipificación COIP',
  'Multas y Puntos',
  'Procedimiento e Impugnación',
  'Casos Prácticos',
];

export const QuizView: React.FC<QuizViewProps> = ({ attempts, onRecordAttempt }) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todas');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ questionId: string; chosen: number; correct: number }[]>([]);

  const availablePool = useMemo(() => {
    if (selectedCategory === 'Todas') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  const startQuiz = () => {
    const shuffled = [...availablePool].sort(() => Math.random() - 0.5);
    const slice = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    setActiveQuestions(slice);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setPhase('playing');
  };

  const currentQuestion = activeQuestions[currentIndex];

  const handleChooseOption = (optionIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        chosen: optionIdx,
        correct: currentQuestion.correctIndex,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      const correctCount = answers.filter((a) => a.chosen === a.correct).length;
      onRecordAttempt({
        id: `quiz-${Date.now()}`,
        date: new Date().toISOString(),
        score: correctCount,
        total: activeQuestions.length,
        category: selectedCategory,
      });
      setPhase('summary');
    }
  };

  // Soporte de teclado 1-4 durante la pregunta
  useEffect(() => {
    if (phase !== 'playing' || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedOption === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          handleChooseOption(idx);
        }
      } else if (selectedOption !== null && e.key === 'Enter') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const correctTotal = answers.filter((a) => a.chosen === a.correct).length;
  const gradeOverTen =
    activeQuestions.length > 0
      ? ((correctTotal / activeQuestions.length) * 10).toFixed(1)
      : '0.0';

  if (phase === 'setup') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-8 bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-200 pb-5">
            <p className="text-xs font-semibold text-sky-800 tracking-wide">
              EVALUACIÓN PRÁCTICA DE NORMATIVA VIAL
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-950 text-balance">
              Quiz Evaluativo: Citaciones y Contravenciones COIP
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pon a prueba tu dominio sobre clases de contravenciones, cálculo de multas en SBU, reducción de puntos, límites de velocidad y plazos de impugnación ante los juzgados de tránsito.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                01. Selecciona el eje temático
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Preguntas disponibles en esta selección:{' '}
                <strong className="font-mono text-slate-900">{availablePool.length}</strong>
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                02. Extensión del examen
              </label>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 15].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={`px-4 py-2 text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                      questionCount === count
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {count} preguntas
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
            <span className="text-xs text-slate-500">
              Incluye retroalimentación jurídica inmediata con artículo exacto del COIP.
            </span>
            <button
              type="button"
              onClick={startQuiz}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-sky-700 text-white hover:bg-sky-800 transition-colors cursor-pointer"
            >
              <span>Comenzar evaluación</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        <aside className="lg:col-span-4 bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="font-display text-sm font-bold text-slate-950">
              Historial de Evaluaciones
            </h2>
            <Award className="w-4 h-4 text-sky-700" />
          </div>

          {attempts.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center leading-relaxed">
              Completa tu primer quiz para registrar tu calificación sobre 10 puntos.
            </p>
          ) : (
            <div className="divide-y divide-slate-200 max-h-80 overflow-y-auto">
              {attempts.map((att) => {
                const nota = ((att.score / att.total) * 10).toFixed(1);
                return (
                  <div key={att.id} className="py-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-900">{att.category}</p>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {new Date(att.date).toLocaleDateString('es-EC')} · {att.score}/{att.total} aciertos
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-slate-950">
                      {nota}/10
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    );
  }

  if (phase === 'playing' && currentQuestion) {
    const progressPct = ((currentIndex + 1) / activeQuestions.length) * 100;
    const isAnswered = selectedOption !== null;
    const isCorrect = selectedOption === currentQuestion.correctIndex;

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="bg-white border border-slate-200 p-5 sm:p-7 space-y-6">
          {/* Progreso */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>{currentQuestion.category}</span>
              <span className="font-mono font-semibold text-slate-900">
                Pregunta {currentIndex + 1} de {activeQuestions.length}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-sky-700 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Enunciado */}
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 leading-snug text-balance">
            {currentQuestion.question}
          </h2>

          {/* Opciones */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isRight = currentQuestion.correctIndex === idx;

              let styleClass =
                'border-slate-200 bg-white hover:border-slate-400 text-slate-900';
              if (isAnswered) {
                if (isRight) {
                  styleClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                } else if (isChosen && !isRight) {
                  styleClass = 'border-red-600 bg-red-50 text-red-950';
                } else {
                  styleClass = 'border-slate-200 bg-slate-50 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleChooseOption(idx)}
                  className={`w-full text-left p-3.5 border transition-colors flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5 shrink-0">
                      {idx + 1}.
                    </span>
                    <span className="text-sm font-medium leading-snug">{opt}</span>
                  </div>
                  {isAnswered && isRight && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isChosen && !isRight && (
                    <XCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Retroalimentación inmediata */}
          {isAnswered && (
            <div
              className={`border p-4 space-y-2 ${
                isCorrect
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/80 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold">
                  {isCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta'}
                </span>
                <span className="font-mono text-xs font-semibold">
                  {currentQuestion.legalReference}
                </span>
              </div>
              <p className="text-xs leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Cancelar examen
            </button>

            {isAnswered ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-sky-700 text-white hover:bg-sky-800 transition-colors cursor-pointer"
              >
                <span>
                  {currentIndex + 1 < activeQuestions.length
                    ? 'Siguiente pregunta'
                    : 'Ver calificación final'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="text-[11px] text-slate-400">
                Atajo: teclas 1–4 para responder
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-semibold text-sky-800">RESULTADO DE LA EVALUACIÓN</p>
          <h2 className="font-display text-2xl font-bold text-slate-950 mt-1">
            Calificación obtenida: <span className="font-mono">{gradeOverTen} / 10</span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Respondiste correctamente{' '}
            <strong className="font-mono text-slate-900">
              {correctTotal} de {activeQuestions.length}
            </strong>{' '}
            preguntas ({selectedCategory}).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPhase('setup')}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-sky-700 text-white hover:bg-sky-800 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Nuevo intento</span>
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <BookOpen className="w-4 h-4 text-sky-700" />
          <span>Revisión detallada por pregunta</span>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200">
          {activeQuestions.map((q, idx) => {
            const ans = answers[idx];
            const ok = ans && ans.chosen === ans.correct;
            return (
              <div key={q.id} className="p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-900">
                    {idx + 1}. {q.question}
                  </p>
                  {ok ? (
                    <span className="text-xs font-semibold text-emerald-700 shrink-0">
                      Correcta
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-red-700 shrink-0">
                      Incorrecta
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-700">
                  <strong>Respuesta correcta:</strong> {q.options[q.correctIndex]}
                </p>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  <span className="font-mono font-medium text-sky-800">
                    {q.legalReference}:
                  </span>{' '}
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
