import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  RotateCcw,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getUnitById, shuffleArray } from '../data/scienceBank';
import {
  STUDENT_NAME,
  type FillBlankItem,
  type MatchingItem,
  type PlayableQuestion,
  type QuizMode,
} from '../types/science';
import {
  playClickSound,
  playCorrectSound,
  playVictorySound,
  playWrongSound,
} from '../utils/soundFx';
import { ScienceDiagram } from './ScienceDiagram';
import { StudentPortrait } from './StudentPortrait';

interface QuizSessionResult {
  mode: QuizMode;
  unitId?: string;
  score: number;
  correct: number;
  total: number;
  bestStreak: number;
  wrongIds: string[];
  correctIds: string[];
}

interface QuizViewProps {
  title: string;
  mode: QuizMode;
  unitId?: string;
  questions: PlayableQuestion[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onExit: () => void;
  onFinish: (result: QuizSessionResult) => void;
  onRestart: () => void;
  onReviewMistakes: (wrongIds: string[]) => void;
}

const OPTION_LETTERS = ['أ', 'ب', 'ج', 'د'];
const SPEED_SECONDS = 60;

export function QuizView({
  title,
  mode,
  unitId,
  questions,
  soundEnabled,
  onToggleSound,
  onExit,
  onFinish,
  onRestart,
  onReviewMistakes,
}: QuizViewProps) {
  const [index, setIndex] = useState(0);
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [selectedTf, setSelectedTf] = useState<boolean | null>(null);
  const [filledBlanks, setFilledBlanks] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [activeLeft, setActiveLeft] = useState<string | null>(null);

  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [correctIds, setCorrectIds] = useState<string[]>([]);

  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(SPEED_SECONDS);
  const [companionMsg, setCompanionMsg] = useState(`ركّز جيدًا يا ${STUDENT_NAME}، أنت قدّها!`);

  const finishCommitted = useRef(false);
  const currentQ = questions[index];
  const unit = currentQ ? getUnitById(currentQ.unitId) : null;

  const shuffledRightChoices = useMemo(() => {
    if (!currentQ || currentQ.type !== 'matching') return [];
    return shuffleArray(currentQ.pairs.map((p) => p.right));
  }, [currentQ]);

  const shuffledFillChoices = useMemo(() => {
    if (!currentQ || currentQ.type !== 'fill') return [];
    return shuffleArray(currentQ.choices);
  }, [currentQ]);

  const completeQuiz = useCallback(
    (finalStats: {
      score: number;
      correct: number;
      total: number;
      bestStreak: number;
      wrongIds: string[];
      correctIds: string[];
    }) => {
      if (finishCommitted.current) return;
      finishCommitted.current = true;
      setFinished(true);
      if (soundEnabled) playVictorySound();
      onFinish({
        mode,
        unitId,
        ...finalStats,
      });
    },
    [mode, onFinish, soundEnabled, unitId]
  );

  // Speed round timer
  useEffect(() => {
    if (mode !== 'speed' || finished) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, finished]);

  useEffect(() => {
    if (mode === 'speed' && timeLeft === 0 && !finished) {
      completeQuiz({
        score,
        correct: correctCount,
        total: correctCount + wrongIds.length || 1,
        bestStreak,
        wrongIds,
        correctIds,
      });
    }
  }, [bestStreak, completeQuiz, correctCount, correctIds, finished, mode, score, timeLeft, wrongIds]);

  const recordOutcome = useCallback(
    (ok: boolean) => {
      if (!currentQ || answered) return;
      setAnswered(true);
      setIsCorrect(ok);

      if (ok) {
        const nextStreak = streak + 1;
        const points = mode === 'speed' ? 10 + Math.min(nextStreak - 1, 4) * 3 : 10;
        setScore((s) => s + points);
        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        setCorrectIds((prev) => (prev.includes(currentQ.id) ? prev : [...prev, currentQ.id]));
        setCompanionMsg(
          nextStreak >= 3
            ? `ما شاء الله! سلسلة ${nextStreak} إجابات صحيحة متتالية`
            : 'أحسنت يا بطل! إجابة صحيحة'
        );
        if (soundEnabled) playCorrectSound(nextStreak);
      } else {
        setStreak(0);
        setWrongIds((prev) => (prev.includes(currentQ.id) ? prev : [...prev, currentQ.id]));
        setCompanionMsg('لا بأس، اقرأ التفسير وتعلّم منها للقادم');
        if (soundEnabled) playWrongSound();
      }
    },
    [answered, currentQ, mode, soundEnabled, streak]
  );

  const handleNext = useCallback(() => {
    if (!currentQ) return;
    if (soundEnabled) playClickSound();

    if (index + 1 >= questions.length) {
      completeQuiz({
        score,
        correct: correctCount,
        total: questions.length,
        bestStreak,
        wrongIds,
        correctIds,
      });
      return;
    }

    setIndex((i) => i + 1);
    setSelectedMcq(null);
    setSelectedTf(null);
    setFilledBlanks([]);
    setMatchedPairs({});
    setActiveLeft(null);
    setAnswered(false);
    setIsCorrect(null);
    setCompanionMsg('سؤال جديد! خذ وقتك وفكّر جيدًا');
  }, [bestStreak, completeQuiz, correctCount, correctIds, currentQ, index, questions.length, score, soundEnabled, wrongIds]);

  // Keyboard shortcuts
  useEffect(() => {
    if (finished || !currentQ) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && answered) {
        e.preventDefault();
        handleNext();
        return;
      }
      if (!answered && currentQ.type === 'mcq') {
        const idx = ['1', '2', '3', '4'].indexOf(e.key);
        if (idx >= 0) {
          setSelectedMcq(idx);
          recordOutcome(idx === currentQ.correctIndex);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answered, currentQ, finished, handleNext, recordOutcome]);

  const handleFillPick = (word: string, q: FillBlankItem) => {
    if (answered) return;
    if (soundEnabled) playClickSound();
    if (filledBlanks.length >= q.blanks.length) return;
    const next = [...filledBlanks, word];
    setFilledBlanks(next);
    if (next.length === q.blanks.length) {
      const ok = q.blanks.every((target, i) => next[i] === target);
      recordOutcome(ok);
    }
  };

  const handleMatchRight = (right: string, q: MatchingItem) => {
    if (answered || !activeLeft) return;
    if (soundEnabled) playClickSound();
    const next = { ...matchedPairs, [activeLeft]: right };
    setMatchedPairs(next);
    setActiveLeft(null);
    if (Object.keys(next).length === q.pairs.length) {
      const ok = q.pairs.every((p) => next[p.left] === p.right);
      recordOutcome(ok);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="bg-white border border-[#E2E6E1] rounded-2xl p-10 text-center space-y-4">
        <StudentPortrait size="lg" className="mx-auto" />
        <h2 className="font-display text-2xl font-bold">لا توجد أسئلة في هذا الاختيار حاليًا</h2>
        <button
          type="button"
          onClick={onExit}
          className="px-6 py-3 rounded-xl bg-[#0F766E] text-white font-display font-bold cursor-pointer"
        >
          العودة للرئيسية
        </button>
      </div>
    );
  }

  if (finished) {
    const totalAnswered = mode === 'speed' ? Math.max(correctCount + wrongIds.length, 1) : questions.length;
    const pct = Math.round((correctCount / totalAnswered) * 100);
    const gradeLabel =
      pct >= 90
        ? `ممتاز جدًا يا ${STUDENT_NAME}! أداء مشرّف`
        : pct >= 75
          ? `جيد جدًا يا ${STUDENT_NAME}! مستوى رائع وتحتاج مراجعة بسيطة`
          : pct >= 50
            ? `جيد يا ${STUDENT_NAME}! استمر في التدريب لتصل للعلامة الكاملة`
            : `بداية طيبة يا ${STUDENT_NAME}! راجع الملخص وأعد المحاولة`;

    return (
      <div className="max-w-2xl mx-auto bg-white border border-[#E2E6E1] rounded-2xl p-8 sm:p-10 text-center space-y-6 animate-pop">
        <StudentPortrait size="lg" mood={pct >= 75 ? 'celebrate' : 'idle'} className="mx-auto" />
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#51605A]">{title}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#18221E] tabular-nums">
            {pct}%
          </h2>
          <p className="text-base font-medium text-[#0F766E]">{gradeLabel}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 border-y border-[#E2E6E1] py-5">
          <div>
            <p className="text-xs text-[#51605A]">الإجابات الصحيحة</p>
            <p className="font-display text-2xl font-bold text-[#15803D] tabular-nums">
              {correctCount}/{totalAnswered}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#51605A]">مجموع النقاط</p>
            <p className="font-display text-2xl font-bold text-[#18221E] tabular-nums">{score}</p>
          </div>
          <div>
            <p className="text-xs text-[#51605A]">أطول سلسلة</p>
            <p className="font-display text-2xl font-bold text-[#C96A14] tabular-nums">
              {bestStreak}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F766E] text-white font-display font-bold hover:bg-[#0D625B] cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            أعد الاختبار
          </button>
          {wrongIds.length > 0 && (
            <button
              type="button"
              onClick={() => onReviewMistakes(wrongIds)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] font-display font-bold hover:bg-[#FEE2E2] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              راجع أخطاءك ({wrongIds.length})
            </button>
          )}
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#18221E] border border-[#D4DDD6] font-display font-bold hover:bg-[#F6F7F5] cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            الرئيسية
          </button>
        </div>
      </div>
    );
  }

  const progressPct =
    mode === 'speed' ? (timeLeft / SPEED_SECONDS) * 100 : ((index + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Top Quiz HUD */}
      <div className="bg-white border border-[#E2E6E1] rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#51605A] hover:text-[#18221E] cursor-pointer whitespace-nowrap"
          >
            <ArrowRight className="w-4 h-4" />
            خروج
          </button>
          <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
          <span className="font-display font-bold text-sm sm:text-base text-[#18221E]">{title}</span>
        </div>

        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          {mode === 'speed' ? (
            <span className={`inline-flex items-center gap-1.5 ${timeLeft <= 10 ? 'text-[#B91C1C]' : 'text-[#C96A14]'}`}>
              <Timer className="w-4 h-4" />
              {timeLeft} ث
            </span>
          ) : (
            <span className="text-[#51605A]">
              السؤال {index + 1} من {questions.length}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-[#C96A14]">
            <Flame className="w-4 h-4" />
            {streak}
          </span>
          <span className="text-[#0F766E]">{score} نقطة</span>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'كتم الصوت' : 'تفعيل الصوت'}
            className="p-2 rounded-lg text-[#51605A] hover:bg-[#F6F7F5] cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

        <div className="w-full h-2 rounded-full bg-[#EFF2EF] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPct}%`,
              backgroundColor: mode === 'speed' && timeLeft <= 10 ? '#B91C1C' : unit?.color ?? '#0F766E',
            }}
          />
        </div>
      </div>

      {/* Student Companion Bar (cutout photo + name visible on every quiz question page) */}
      <div className="bg-white border border-[#E2E6E1] rounded-2xl px-4 py-3 flex items-center gap-3.5">
        <StudentPortrait
          size="sm"
          shape="cutout"
          mood={answered ? (isCorrect ? 'correct' : 'wrong') : 'idle'}
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs text-[#51605A]">
            <strong className="text-[#0F766E]">{STUDENT_NAME}</strong>{' '}
            <span aria-hidden="true">·</span> {unit?.shortTitle}{' '}
            <span aria-hidden="true">·</span> الدرس {currentQ.lessonCode}: {currentQ.lessonTitle}
          </p>
          <p
            className={`text-sm font-bold truncate ${
              answered
                ? isCorrect
                  ? 'text-[#15803D]'
                  : 'text-[#B91C1C]'
                : 'text-[#18221E]'
            }`}
          >
            {companionMsg}
          </p>
        </div>
      </div>

      {/* Main Question Card */}
      <section
        key={currentQ.id}
        className={`bg-white border border-[#E2E6E1] rounded-2xl overflow-hidden animate-pop ${
          answered && isCorrect === false ? 'animate-shake' : ''
        }`}
      >
        <div className="h-1.5 w-full" style={{ backgroundColor: unit?.color ?? '#0F766E' }} />
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#51605A]">
              {currentQ.type === 'mcq' && 'اختيار من متعدد'}
              {currentQ.type === 'truefalse' && 'صح أم خطأ'}
              {currentQ.type === 'fill' && 'أكمل الفراغ'}
              {currentQ.type === 'matching' && 'صل بين العمودين'}
              <span aria-hidden="true"> · </span>
              الصف السابع
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#18221E] leading-relaxed">
              {currentQ.prompt}
            </h2>
          </div>

          {currentQ.diagram && <ScienceDiagram id={currentQ.diagram} accent={unit?.color} />}

          {/* MCQ */}
          {currentQ.type === 'mcq' && (
            <div className="grid grid-cols-1 gap-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedMcq === idx;
                const isRightOption = idx === currentQ.correctIndex;
                let stateClass =
                  'bg-[#FAFBFA] border-[#DCE2DC] text-[#18221E] hover:border-[#0F766E] hover:bg-[#EDF7F5]/60';
                if (answered) {
                  if (isRightOption) {
                    stateClass = 'bg-[#ECFDF5] border-[#15803D] text-[#14532D]';
                  } else if (isSelected && !isRightOption) {
                    stateClass = 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
                  } else {
                    stateClass = 'bg-[#FAFBFA] border-[#E2E6E1] text-[#7B8A83]';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setSelectedMcq(idx);
                      recordOutcome(idx === currentQ.correctIndex);
                    }}
                    className={`w-full text-right p-4 rounded-xl border-2 transition-colors flex items-center gap-3.5 cursor-pointer disabled:cursor-default ${stateClass}`}
                  >
                    <span className="w-8 h-8 rounded-lg bg-white border border-current/20 flex items-center justify-center font-display font-bold text-sm shrink-0">
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="flex-1 font-medium text-base leading-snug">{opt}</span>
                    {answered && isRightOption && <Check className="w-5 h-5 text-[#15803D] shrink-0" />}
                    {answered && isSelected && !isRightOption && <X className="w-5 h-5 text-[#B91C1C] shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* True / False */}
          {currentQ.type === 'truefalse' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { val: true, label: 'عبارة صحيحة (✓)' },
                { val: false, label: 'عبارة خاطئة (×)' },
              ].map((item) => {
                const isSelected = selectedTf === item.val;
                const isRightOption = currentQ.answer === item.val;
                let cls = 'bg-[#FAFBFA] border-[#DCE2DC] text-[#18221E] hover:border-[#0F766E]';
                if (answered) {
                  if (isRightOption) cls = 'bg-[#ECFDF5] border-[#15803D] text-[#14532D]';
                  else if (isSelected) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
                  else cls = 'bg-[#FAFBFA] border-[#E2E6E1] text-[#7B8A83]';
                }
                return (
                  <button
                    key={String(item.val)}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setSelectedTf(item.val);
                      recordOutcome(item.val === currentQ.answer);
                    }}
                    className={`p-5 rounded-xl border-2 font-display font-bold text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Fill in the blanks */}
          {currentQ.type === 'fill' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F6F7F5] border border-[#E2E6E1] flex flex-wrap items-center gap-2 text-sm">
                <span className="text-[#51605A] font-medium">إجابتك المختارة:</span>
                {currentQ.blanks.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    disabled={answered || !filledBlanks[i]}
                    onClick={() => {
                      if (!answered) setFilledBlanks((prev) => prev.filter((__, idx) => idx !== i));
                    }}
                    className={`px-3 py-1 rounded-lg font-bold border ${
                      filledBlanks[i]
                        ? answered
                          ? filledBlanks[i] === currentQ.blanks[i]
                            ? 'bg-[#ECFDF5] border-[#15803D] text-[#14532D]'
                            : 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]'
                          : 'bg-white border-[#0F766E] text-[#0F766E] cursor-pointer'
                        : 'bg-white border-dashed border-[#94A3B8] text-[#94A3B8]'
                    }`}
                  >
                    {filledBlanks[i] ?? `فراغ ${i + 1}`}
                  </button>
                ))}
                {!answered && filledBlanks.length > 0 && (
                  <span className="text-xs text-[#64736D]">(اضغط على الكلمة لإزالتها)</span>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {shuffledFillChoices.map((word) => {
                  const used = filledBlanks.includes(word);
                  return (
                    <button
                      key={word}
                      type="button"
                      disabled={answered || used}
                      onClick={() => handleFillPick(word, currentQ)}
                      className={`px-4 py-2.5 rounded-xl border-2 text-sm sm:text-base font-bold transition-colors cursor-pointer disabled:cursor-default ${
                        used
                          ? 'bg-[#EFF2EF] border-[#E2E6E1] text-[#94A3B8]'
                          : 'bg-white border-[#D4DDD6] text-[#18221E] hover:border-[#0F766E] hover:bg-[#EDF7F5]'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
              {answered && !isCorrect && (
                <p className="text-sm font-bold text-[#14532D]">
                  الإجابة النموذجية: {currentQ.blanks.join(' ، ')}
                </p>
              )}
            </div>
          )}

          {/* Matching */}
          {currentQ.type === 'matching' && (
            <div className="space-y-4">
              <p className="text-xs text-[#51605A]">
                اضغط على عنصر من اليمين ثم اضغط على ما يطابقه من اليسار:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  {currentQ.pairs.map((pair, i) => {
                    const chosen = matchedPairs[pair.left];
                    const isSelected = activeLeft === pair.left;
                    const pairRightOk = answered && chosen === pair.right;
                    const pairWrong = answered && chosen !== pair.right;
                    return (
                      <button
                        key={pair.left}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          if (chosen) {
                            const copy = { ...matchedPairs };
                            delete copy[pair.left];
                            setMatchedPairs(copy);
                          }
                          setActiveLeft(pair.left);
                        }}
                        className={`w-full text-right p-3.5 rounded-xl border-2 text-sm font-bold transition-colors cursor-pointer disabled:cursor-default ${
                          pairRightOk
                            ? 'bg-[#ECFDF5] border-[#15803D] text-[#14532D]'
                            : pairWrong
                              ? 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]'
                              : isSelected
                                ? 'bg-[#EDF7F5] border-[#0F766E] text-[#0F766E]'
                                : 'bg-[#FAFBFA] border-[#DCE2DC] text-[#18221E] hover:border-[#0F766E]'
                        }`}
                      >
                        <span className="tabular-nums ml-1.5 text-[#51605A]">{i + 1}.</span>
                        {pair.left}
                        {chosen && (
                          <span className="block text-xs font-medium mt-1 text-[#0F766E]">
                            ← {chosen}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-2.5">
                  {shuffledRightChoices.map((rightText) => {
                    const used = Object.values(matchedPairs).includes(rightText);
                    return (
                      <button
                        key={rightText}
                        type="button"
                        disabled={answered || !activeLeft || used}
                        onClick={() => handleMatchRight(rightText, currentQ)}
                        className={`w-full text-right p-3.5 rounded-xl border-2 text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${
                          used
                            ? 'bg-[#EFF2EF] border-[#E2E6E1] text-[#94A3B8]'
                            : activeLeft
                              ? 'bg-white border-[#0F766E]/60 text-[#18221E] hover:bg-[#EDF7F5]'
                              : 'bg-[#FAFBFA] border-[#E2E6E1] text-[#51605A]'
                        }`}
                      >
                        {rightText}
                      </button>
                    );
                  })}
                </div>
              </div>
              {answered && !isCorrect && (
                <div className="text-sm text-[#14532D] space-y-1">
                  <p className="font-bold">الإجابة النموذجية:</p>
                  {currentQ.pairs.map((p) => (
                    <p key={p.left}>
                      {p.left} ← {p.right}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Feedback & Explanation */}
          {answered && (
            <div
              className={`p-4 sm:p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop ${
                isCorrect
                  ? 'bg-[#ECFDF5] border-[#BBF7D0] text-[#14532D]'
                  : 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]'
              }`}
            >
              <div className="space-y-1">
                <p className="font-display font-bold text-base flex items-center gap-1.5">
                  {isCorrect ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                  {isCorrect ? 'إجابة صحيحة' : 'إجابة غير صحيحة'}
                </p>
                <p className="text-sm leading-relaxed text-[#18221E]">{currentQ.explanation}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#18221E] text-white font-display font-bold text-sm hover:bg-[#293832] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {index + 1 >= questions.length ? 'عرض النتيجة' : 'السؤال التالي'}
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
