import { ArrowLeft, BookOpen, Flame, Play, RotateCcw, Timer, Trophy } from 'lucide-react';
import { ALL_LESSONS, ALL_PLAYABLE_QUESTIONS, ALL_UNITS } from '../data/scienceBank';
import { STUDENT_NAME, type StoredProgress } from '../types/science';
import { StudentPortrait } from './StudentPortrait';

interface HomeViewProps {
  progress: StoredProgress;
  onStartExam: (count: number) => void;
  onStartSpeed: () => void;
  onStartUnit: (unitId: string) => void;
  onStartMistakes: () => void;
  onOpenSummary: (unitId?: string) => void;
  onUpdateName: (name: string) => void;
}

export function HomeView({
  progress,
  onStartExam,
  onStartSpeed,
  onStartUnit,
  onStartMistakes,
  onOpenSummary,
}: HomeViewProps) {
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  return (
    <div className="space-y-10 animate-pop">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E2E6E1] rounded-2xl p-6 lg:p-10">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#51605A]">
              باسم الطالب: <strong className="text-[#0F766E] font-bold">{STUDENT_NAME}</strong>{' '}
              <span aria-hidden="true">·</span> علوم الصف السابع{' '}
              <span aria-hidden="true">·</span> الفصل الدراسي الأول
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.18] text-[#18221E] max-w-xl">
              اختبر نفسك في جميع دروس العلوم بأسلوب شيّق
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#51605A] max-w-2xl">
              لعبة اختبار تجريبي متكاملة باسم {STUDENT_NAME}، مأخوذة مباشرة من ملخص علوم الصف السابع
              (إعداد أبو إلياس الوضاحي) وإجاباته النموذجية، مع {ALL_PLAYABLE_QUESTIONS.length} سؤالًا
              تفاعليًا وصورتك مفرّغة الخلفية في كل صفحة من الملخص.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onStartExam(20)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F766E] text-white font-display font-bold text-base hover:bg-[#0D625B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              ابدأ الاختبار الشامل (20 سؤالًا)
            </button>
            <button
              type="button"
              onClick={onStartSpeed}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FCF3EB] text-[#9A4E0B] border border-[#F0D5BC] font-display font-bold text-base hover:bg-[#F8E5D3] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Timer className="w-4 h-4" />
              تحدي السرعة (60 ثانية)
            </button>
            <button
              type="button"
              onClick={() => onOpenSummary('all')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#18221E] border border-[#D4DDD6] font-display font-bold text-base hover:bg-[#F6F7F5] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-[#0F766E]" />
              صفحات الملخص ({ALL_LESSONS.length})
            </button>
          </div>

          {progress.mistakeIds.length > 0 && (
            <div className="pt-1">
              <button
                type="button"
                onClick={onStartMistakes}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                أعد اختبار أخطائك السابقة ({progress.mistakeIds.length} سؤال)
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[360px] lg:min-h-[430px] bg-gradient-to-b from-[#EDF7F5] via-[#F6FAF9] to-[#E2EFEA] border border-[#DCE8E4] flex flex-col justify-end">
          <StudentPortrait size="hero" shape="cutout" mood="idle" className="pb-14" />
          <div className="absolute inset-x-0 bottom-0 bg-white/90 backdrop-blur-sm border-t border-[#DCE8E4] px-5 py-3.5 text-center">
            <p className="font-display text-xl font-extrabold text-[#18221E] leading-tight">
              {STUDENT_NAME}
            </p>
            <p className="text-xs font-medium text-[#0F766E] mt-0.5">
              الصف السابع <span aria-hidden="true">·</span> سلطنة عُمان
            </p>
          </div>
        </div>
      </section>

      {/* 4-column Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2E6E1] rounded-2xl divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-[#E2E6E1]">
        <StatCell
          icon={<Trophy className="w-5 h-5 text-[#0F766E]" />}
          label="أفضل نتيجة اختبار"
          value={`${progress.bestScorePercent}%`}
          sub={`${progress.totalQuizzesTaken} اختبارات مكتملة`}
        />
        <StatCell
          icon={<Flame className="w-5 h-5 text-[#C96A14]" />}
          label="أطول سلسلة إجابات صحيحة"
          value={`${progress.bestStreak}`}
          sub="إجابات متتالية صحيحة"
        />
        <StatCell
          icon={<Timer className="w-5 h-5 text-[#1D68B0]" />}
          label="أعلى نقاط تحدي السرعة"
          value={`${progress.bestSpeedScore}`}
          sub="في جولة 60 ثانية"
        />
        <StatCell
          icon={<BookOpen className="w-5 h-5 text-[#2E7D32]" />}
          label="دقة الإجابات الكلية"
          value={`${accuracy}%`}
          sub={`${progress.totalCorrect} من ${progress.totalAnswered} سؤال`}
        />
      </section>

      {/* 6 Units Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18221E]">
              اختر وحدة لبدء التحدي
            </h2>
            <p className="text-sm text-[#51605A] mt-1">
              كل وحدة تحتوي على جميع دروسها وأسئلتها المطابقة لاختبارات الوزارة
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartExam(30)}
            className="text-sm font-bold text-[#0F766E] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            اختبار وزاري مطوّل (30 سؤالًا)
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALL_UNITS.map((unit) => {
            const totalQuestions = unit.lessons.reduce((sum, l) => sum + l.playable.length, 0);
            const stat = progress.unitScores[unit.id];
            const bestPct = stat?.bestPercent ?? 0;

            return (
              <article
                key={unit.id}
                className="bg-white border border-[#E2E6E1] rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="h-1.5 w-full" style={{ backgroundColor: unit.color }} />
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#51605A]">
                      الوحدة {unit.number} <span aria-hidden="true">·</span> {unit.lessons.length}{' '}
                      دروس <span aria-hidden="true">·</span> {totalQuestions} سؤالًا
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#18221E] leading-snug">
                      {unit.shortTitle}
                    </h3>
                    <p className="text-sm text-[#51605A] leading-relaxed">
                      {unit.title.replace(/^الوحدة [^:]+:\s*/, '')}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[#51605A]">
                        <span>أفضل إنجاز</span>
                        <span className="font-mono font-semibold tabular-nums text-[#18221E]">
                          {bestPct}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#EFF2EF] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${bestPct}%`, backgroundColor: unit.color }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onStartUnit(unit.id)}
                        className="flex-1 py-2.5 px-4 rounded-xl text-white font-display font-bold text-sm transition-opacity hover:opacity-92 cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: unit.color }}
                      >
                        ابدأ الوحدة
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenSummary(unit.id)}
                        className="py-2.5 px-4 rounded-xl border border-[#DCE2DC] text-[#18221E] text-sm font-bold hover:bg-[#F6F7F5] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        الملخص
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function StatCell({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="p-5 sm:p-6 space-y-1.5">
      <div className="flex items-center gap-2 text-[#51605A]">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="font-display text-3xl font-extrabold text-[#18221E] tabular-nums">{value}</p>
      <p className="text-xs text-[#64736D]">{sub}</p>
    </div>
  );
}
