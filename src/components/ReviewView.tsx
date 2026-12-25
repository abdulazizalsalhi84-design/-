import { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw } from 'lucide-react';
import {
  ALL_OPEN_QUESTIONS,
  ALL_UNITS,
  getQuestionById,
  getUnitById,
} from '../data/scienceBank';
import { STUDENT_NAME, type StoredProgress } from '../types/science';
import { ScienceDiagram } from './ScienceDiagram';
import { StudentPortrait } from './StudentPortrait';

interface ReviewViewProps {
  progress: StoredProgress;
  onToggleMastered: (openId: string) => void;
  onStartMistakesQuiz: () => void;
}

export function ReviewView({
  progress,
  onToggleMastered,
  onStartMistakesQuiz,
}: ReviewViewProps) {
  const [unitFilter, setUnitFilter] = useState('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [tab, setTab] = useState<'open' | 'mistakes'>('open');

  const openItems = useMemo(() => {
    if (unitFilter === 'all') return ALL_OPEN_QUESTIONS;
    return ALL_OPEN_QUESTIONS.filter((item) => item.unitId === unitFilter);
  }, [unitFilter]);

  const mistakeQuestions = useMemo(
    () =>
      progress.mistakeIds
        .map((id) => getQuestionById(id))
        .filter((q): q is NonNullable<typeof q> => Boolean(q)),
    [progress.mistakeIds]
  );

  return (
    <div className="space-y-8 animate-pop">
      {/* Header with Student Photo */}
      <section className="bg-white border border-[#E2E6E1] rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <StudentPortrait size="md" shape="cutout" />
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#51605A]">
              <strong className="text-[#0F766E]">{STUDENT_NAME}</strong>{' '}
              <span aria-hidden="true">·</span> {ALL_OPEN_QUESTIONS.length} سؤالًا مقاليًا{' '}
              <span aria-hidden="true">·</span> أُتقن {progress.masteredOpenIds.length} منها
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18221E]">
              بطاقات التفسير ومراجعة الأخطاء
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F2F4F1] rounded-xl self-start md:self-auto">
          <button
            type="button"
            onClick={() => setTab('open')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'open'
                ? 'bg-white text-[#18221E] shadow-xs'
                : 'text-[#51605A] hover:text-[#18221E]'
            }`}
          >
            أسئلة فسّر وقارن ({ALL_OPEN_QUESTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('mistakes')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'mistakes'
                ? 'bg-white text-[#B91C1C] shadow-xs'
                : 'text-[#51605A] hover:text-[#18221E]'
            }`}
          >
            أخطائي السابقة ({mistakeQuestions.length})
          </button>
        </div>
      </section>

      {tab === 'open' ? (
        <>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setUnitFilter('all')}
              className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                unitFilter === 'all'
                  ? 'bg-[#18221E] text-white'
                  : 'bg-white border border-[#E2E6E1] text-[#51605A]'
              }`}
            >
              جميع الوحدات
            </button>
            {ALL_UNITS.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setUnitFilter(u.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                  unitFilter === u.id
                    ? 'text-white'
                    : 'bg-white border border-[#E2E6E1] text-[#51605A]'
                }`}
                style={unitFilter === u.id ? { backgroundColor: u.color } : undefined}
              >
                {u.number}. {u.shortTitle}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {openItems.map((item) => {
              const unit = getUnitById(item.unitId);
              const revealed = Boolean(revealedIds[item.id]);
              const mastered = progress.masteredOpenIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#E2E6E1] rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="h-1.5 w-full" style={{ backgroundColor: unit.color }} />
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-medium text-[#51605A]">
                          {unit.shortTitle} <span aria-hidden="true">·</span> {item.lessonCode}{' '}
                          {item.lessonTitle}
                        </p>
                        <StudentPortrait size="xs" mood={mastered ? 'correct' : 'idle'} />
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#18221E] leading-relaxed">
                        {item.prompt}
                      </h2>
                      {item.diagram && <ScienceDiagram id={item.diagram} accent={unit.color} />}
                      {revealed && (
                        <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] text-sm text-[#14532D] leading-relaxed animate-pop">
                          <span className="font-bold">الإجابة النموذجية: </span>
                          {item.modelAnswer}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-[#D4DDD6] text-sm font-bold text-[#18221E] hover:bg-[#F6F7F5] cursor-pointer whitespace-nowrap"
                      >
                        {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        {revealed ? 'إخفاء الإجابة' : 'عرض الإجابة النموذجية'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleMastered(item.id)}
                        className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          mastered
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#F2F4F1] text-[#51605A] hover:text-[#18221E]'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        {mastered ? 'أُتقنت' : 'أتقنتها'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      ) : mistakeQuestions.length === 0 ? (
        <div className="bg-white border border-[#E2E6E1] rounded-2xl p-10 text-center space-y-3">
          <StudentPortrait size="lg" mood="celebrate" className="mx-auto" />
          <h2 className="font-display text-2xl font-bold text-[#18221E]">
            سجلك نظيف تمامًا!
          </h2>
          <p className="text-sm text-[#51605A]">
            لا توجد أسئلة خاطئة محفوظة حاليًا. خض اختبارًا جديدًا وستظهر هنا أي أسئلة تحتاج مراجعة.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onStartMistakesQuiz}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B91C1C] text-white font-display font-bold text-sm hover:bg-[#991B1B] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              أعد اختبار جميع الأخطاء ({mistakeQuestions.length})
            </button>
          </div>
          <div className="space-y-3">
            {mistakeQuestions.map((q) => {
              const unit = getUnitById(q.unitId);
              return (
                <article
                  key={q.id}
                  className="bg-white border border-[#E2E6E1] rounded-2xl p-5 flex items-start gap-4"
                >
                  <StudentPortrait size="sm" mood="wrong" />
                  <div className="space-y-1.5 flex-1">
                    <p className="text-xs font-medium text-[#51605A]">
                      {unit.shortTitle} <span aria-hidden="true">·</span> {q.lessonCode}{' '}
                      {q.lessonTitle}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#18221E]">{q.prompt}</h3>
                    <p className="text-sm text-[#14532D] font-medium">
                      الإجابة الصحيحة: {q.explanation}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
