import { useCallback, useEffect, useState } from 'react';
import {
  ALL_PLAYABLE_QUESTIONS,
  getQuestionById,
  getUnitById,
  loadProgress,
  saveProgress,
  shuffleArray,
} from './data/scienceBank';
import { HomeView } from './components/HomeView';
import { QuizView } from './components/QuizView';
import { ReviewView } from './components/ReviewView';
import { SummaryBookletView } from './components/SummaryBookletView';
import { StudentPortrait } from './components/StudentPortrait';
import {
  STUDENT_NAME,
  type AppView,
  type PlayableQuestion,
  type QuizMode,
  type StoredProgress,
} from './types/science';

interface ActiveSession {
  key: number;
  title: string;
  mode: QuizMode;
  unitId?: string;
  questions: PlayableQuestion[];
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [summaryUnitId, setSummaryUnitId] = useState('all');
  const [session, setSession] = useState<ActiveSession | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const startSession = useCallback(
    (title: string, mode: QuizMode, questions: PlayableQuestion[], unitId?: string) => {
      setSession({
        key: Date.now(),
        title,
        mode,
        unitId,
        questions,
      });
      setView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleStartExam = useCallback(
    (count = 20) => {
      const picked = shuffleArray(ALL_PLAYABLE_QUESTIONS).slice(0, count);
      startSession(`اختبار شامل (${count} سؤالًا)`, 'exam', picked);
    },
    [startSession]
  );

  const handleStartSpeed = useCallback(() => {
    const picked = shuffleArray(ALL_PLAYABLE_QUESTIONS);
    startSession('تحدي السرعة (60 ثانية)', 'speed', picked);
  }, [startSession]);

  const handleStartUnit = useCallback(
    (unitId: string) => {
      const unit = getUnitById(unitId);
      const questions = shuffleArray(unit.lessons.flatMap((l) => l.playable));
      startSession(`تحدي ${unit.shortTitle}`, 'unit', questions, unitId);
    },
    [startSession]
  );

  const handleStartLesson = useCallback(
    (lessonId: string) => {
      const questions = ALL_PLAYABLE_QUESTIONS.filter((q) => q.lessonId === lessonId);
      if (questions.length === 0) return;
      startSession(`اختبار الدرس ${questions[0].lessonCode}: ${questions[0].lessonTitle}`, 'lesson', questions, questions[0].unitId);
    },
    [startSession]
  );

  const handleStartMistakes = useCallback(
    (overrideIds?: string[]) => {
      const ids = overrideIds ?? progress.mistakeIds;
      const questions = ids
        .map((id) => getQuestionById(id))
        .filter((q): q is PlayableQuestion => Boolean(q));
      if (questions.length === 0) return;
      startSession('مراجعة الأخطاء السابقة', 'mistakes', shuffleArray(questions));
    },
    [progress.mistakeIds, startSession]
  );

  const handleQuizFinish = useCallback(
    (result: {
      mode: QuizMode;
      unitId?: string;
      score: number;
      correct: number;
      total: number;
      bestStreak: number;
      wrongIds: string[];
      correctIds: string[];
    }) => {
      const pct = Math.round((result.correct / Math.max(result.total, 1)) * 100);
      setProgress((prev) => {
        const nextMistakes = new Set(prev.mistakeIds);
        result.wrongIds.forEach((id) => nextMistakes.add(id));
        result.correctIds.forEach((id) => nextMistakes.delete(id));

        const nextUnitScores = { ...prev.unitScores };
        if (result.unitId && result.mode === 'unit') {
          const old = nextUnitScores[result.unitId] ?? { correct: 0, total: 0, bestPercent: 0 };
          nextUnitScores[result.unitId] = {
            correct: old.correct + result.correct,
            total: old.total + result.total,
            bestPercent: Math.max(old.bestPercent, pct),
          };
        }

        return {
          ...prev,
          bestScorePercent:
            result.mode === 'exam' || result.mode === 'unit'
              ? Math.max(prev.bestScorePercent, pct)
              : prev.bestScorePercent,
          bestSpeedScore:
            result.mode === 'speed' ? Math.max(prev.bestSpeedScore, result.score) : prev.bestSpeedScore,
          totalQuizzesTaken: prev.totalQuizzesTaken + 1,
          totalCorrect: prev.totalCorrect + result.correct,
          totalAnswered: prev.totalAnswered + result.total,
          bestStreak: Math.max(prev.bestStreak, result.bestStreak),
          mistakeIds: Array.from(nextMistakes),
          unitScores: nextUnitScores,
        };
      });
    },
    []
  );

  const handleToggleMastered = useCallback((openId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredOpenIds.includes(openId);
      return {
        ...prev,
        masteredOpenIds: exists
          ? prev.masteredOpenIds.filter((id) => id !== openId)
          : [...prev.masteredOpenIds, openId],
      };
    });
  }, []);

  const navTo = (target: AppView) => {
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#18221E]">
      {/* Clean 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E6E1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navTo('home')}
            className="font-display text-xl font-extrabold tracking-tight text-[#18221E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            أبطال العلوم
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-bold">
            <NavLink active={view === 'home'} onClick={() => navTo('home')}>
              الرئيسية
            </NavLink>
            <NavLink
              active={view === 'quiz'}
              onClick={() => (session ? navTo('quiz') : handleStartExam(20))}
            >
              الاختبار التجريبي
            </NavLink>
            <NavLink
              active={view === 'summary'}
              onClick={() => {
                setSummaryUnitId('all');
                navTo('summary');
              }}
            >
              صفحات الملخص
            </NavLink>
            <NavLink active={view === 'review'} onClick={() => navTo('review')}>
              بنك المراجعة
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={() => handleStartExam(20)}
            className="px-4 py-2 rounded-xl bg-[#0F766E] text-white font-display font-bold text-sm hover:bg-[#0D625B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ابدأ الاختبار
          </button>
        </div>

        {/* Mobile compact nav row */}
        <nav className="md:hidden flex items-center justify-around border-t border-[#EDF0EC] px-2 h-11 text-xs font-bold">
          <NavLink active={view === 'home'} onClick={() => navTo('home')}>
            الرئيسية
          </NavLink>
          <NavLink
            active={view === 'quiz'}
            onClick={() => (session ? navTo('quiz') : handleStartExam(20))}
          >
            الاختبار
          </NavLink>
          <NavLink
            active={view === 'summary'}
            onClick={() => {
              setSummaryUnitId('all');
              navTo('summary');
            }}
          >
            الملخص
          </NavLink>
          <NavLink active={view === 'review'} onClick={() => navTo('review')}>
            المراجعة
          </NavLink>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {view === 'home' && (
          <HomeView
            progress={progress}
            onStartExam={handleStartExam}
            onStartSpeed={handleStartSpeed}
            onStartUnit={handleStartUnit}
            onStartMistakes={() => handleStartMistakes()}
            onOpenSummary={(unitId) => {
              setSummaryUnitId(unitId ?? 'all');
              navTo('summary');
            }}
            onUpdateName={(name) => setProgress((p) => ({ ...p, studentName: name }))}
          />
        )}

        {view === 'quiz' && session && (
          <QuizView
            key={session.key}
            title={session.title}
            mode={session.mode}
            unitId={session.unitId}
            questions={session.questions}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onExit={() => navTo('home')}
            onFinish={handleQuizFinish}
            onRestart={() => {
              if (session.mode === 'exam') handleStartExam(session.questions.length);
              else if (session.mode === 'speed') handleStartSpeed();
              else if (session.mode === 'unit' && session.unitId) handleStartUnit(session.unitId);
              else if (session.mode === 'mistakes') handleStartMistakes();
              else startSession(session.title, session.mode, shuffleArray(session.questions), session.unitId);
            }}
            onReviewMistakes={(ids) => handleStartMistakes(ids)}
          />
        )}

        {view === 'summary' && (
          <SummaryBookletView
            initialUnitId={summaryUnitId}
            onStartLessonQuiz={handleStartLesson}
          />
        )}

        {view === 'review' && (
          <ReviewView
            progress={progress}
            onToggleMastered={handleToggleMastered}
            onStartMistakesQuiz={() => handleStartMistakes()}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-[#E2E6E1] bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#51605A]">
          <div className="flex items-center gap-3">
            <StudentPortrait size="xs" shape="cutout" />
            <span>
              باسم الطالب: <strong className="text-[#18221E]">{STUDENT_NAME}</strong>{' '}
              <span aria-hidden="true">·</span> أبطال العلوم — ملخص علوم الصف السابع (إعداد أبو
              إلياس الوضاحي)
            </span>
          </div>
          <span>بالتوفيق والنجاح يا أبطال</span>
        </div>
      </footer>
    </div>
  );
}

function NavLink({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        active
          ? 'border-[#0F766E] text-[#0F766E]'
          : 'border-transparent text-[#51605A] hover:text-[#18221E]'
      }`}
    >
      {children}
    </button>
  );
}
