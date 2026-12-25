import { useMemo, useState } from 'react';
import {
  Check,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Play,
  Printer,
} from 'lucide-react';
import { ALL_LESSONS, ALL_UNITS } from '../data/scienceBank';
import { STUDENT_NAME } from '../types/science';
import {
  generateStampedPdf,
  triggerPdfDownload,
  type StampPosition,
  type StampShape,
} from '../utils/pdfStamper';
import { ScienceDiagram } from './ScienceDiagram';
import { StudentPortrait } from './StudentPortrait';

interface SummaryBookletViewProps {
  initialUnitId?: string;
  onStartLessonQuiz: (lessonId: string) => void;
}

const POSITION_OPTIONS: { value: StampPosition; label: string }[] = [
  { value: 'top-left', label: 'أعلى اليسار' },
  { value: 'top-right', label: 'أعلى اليمين' },
  { value: 'bottom-left', label: 'أسفل اليسار' },
  { value: 'bottom-right', label: 'أسفل اليمين' },
];

export function SummaryBookletView({
  initialUnitId = 'all',
  onStartLessonQuiz,
}: SummaryBookletViewProps) {
  const [unitFilter, setUnitFilter] = useState(initialUnitId);
  const [showAnswers, setShowAnswers] = useState(true);
  const [stampPosition, setStampPosition] = useState<StampPosition>('top-left');
  const [stampShape, setStampShape] = useState<StampShape>('cutout');
  const [stamping, setStamping] = useState(false);
  const [stampProgress, setStampProgress] = useState<{ page: number; total: number } | null>(null);
  const [stampError, setStampError] = useState<string | null>(null);
  const [stampSuccess, setStampSuccess] = useState(false);

  const visibleLessons = useMemo(() => {
    if (unitFilter === 'all') return ALL_LESSONS;
    return ALL_LESSONS.filter((l) => l.unit.id === unitFilter);
  }, [unitFilter]);

  const handleDownloadStampedPdf = async () => {
    setStamping(true);
    setStampError(null);
    setStampSuccess(false);
    setStampProgress({ page: 0, total: 47 });
    try {
      const pdfBytes = await generateStampedPdf({
        position: stampPosition,
        shape: stampShape,
        size: stampShape === 'cutout' ? 58 : 54,
        includeName: true,
        onProgress: (page, total) => setStampProgress({ page, total }),
      });
      triggerPdfDownload(pdfBytes, 'ملخص_علوم_السابع_عبدالعزيز_الصالحي.pdf');
      setStampSuccess(true);
    } catch (err) {
      setStampError(
        err instanceof Error ? err.message : 'تعذر تجهيز ملف PDF الآن، يرجى المحاولة مجددًا.'
      );
    } finally {
      setStamping(false);
    }
  };

  return (
    <div className="space-y-8 animate-pop">
      {/* Control & PDF Stamper Studio Header */}
      <section className="no-print bg-white border border-[#E2E6E1] rounded-2xl p-6 lg:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <StudentPortrait size="lg" shape={stampShape} />
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#51605A]">
                باسم الطالب: <strong className="text-[#0F766E]">{STUDENT_NAME}</strong>{' '}
                <span aria-hidden="true">·</span> {ALL_LESSONS.length} صفحة درس{' '}
                <span aria-hidden="true">·</span> 47 صفحة PDF أصلية
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18221E]">
                ملخص {STUDENT_NAME} بصورته مفرّغة الخلفية
              </h1>
              <p className="text-sm text-[#51605A] max-w-xl">
                تم تثبيت اسم {STUDENT_NAME} وصورته بدون خلفية في كل صفحة من صفحات الملخص، مع إمكانية
                تحميل ملف الـ PDF الأصلي كاملًا (47 صفحة) بالصورة والاسم معًا.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={stamping}
              onClick={handleDownloadStampedPdf}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] text-white font-display font-bold text-sm hover:bg-[#0D625B] transition-colors cursor-pointer disabled:opacity-65 whitespace-nowrap"
            >
              {stamping ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  جاري الدمج ({stampProgress?.page ?? 0}/{stampProgress?.total ?? 47})
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  تحميل الـ PDF بصورتي (47 صفحة)
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#D4DDD6] text-[#18221E] font-display font-bold text-sm hover:bg-[#F6F7F5] cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              طباعة الصفحات
            </button>
          </div>
        </div>

        {/* Stamp options */}
        <div className="pt-4 border-t border-[#E2E6E1] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#51605A]">موضع الصورة في الـ PDF:</span>
              <div className="flex items-center gap-1 p-1 bg-[#F2F4F1] rounded-lg">
                {POSITION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStampPosition(opt.value)}
                    className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      stampPosition === opt.value
                        ? 'bg-white text-[#0F766E] shadow-xs'
                        : 'text-[#51605A] hover:text-[#18221E]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#51605A]">شكل الصورة:</span>
              <div className="flex items-center gap-1 p-1 bg-[#F2F4F1] rounded-lg">
                <button
                  type="button"
                  onClick={() => setStampShape('cutout')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    stampShape === 'cutout'
                      ? 'bg-white text-[#0F766E] shadow-xs'
                      : 'text-[#51605A] hover:text-[#18221E]'
                  }`}
                >
                  بدون خلفية
                </button>
                <button
                  type="button"
                  onClick={() => setStampShape('circle')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    stampShape === 'circle'
                      ? 'bg-white text-[#0F766E] shadow-xs'
                      : 'text-[#51605A] hover:text-[#18221E]'
                  }`}
                >
                  دائري
                </button>
                <button
                  type="button"
                  onClick={() => setStampShape('rounded')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    stampShape === 'rounded'
                      ? 'bg-white text-[#0F766E] shadow-xs'
                      : 'text-[#51605A] hover:text-[#18221E]'
                  }`}
                >
                  مربع بحواف
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAnswers((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4DDD6] text-xs font-bold text-[#18221E] hover:bg-[#F6F7F5] cursor-pointer whitespace-nowrap"
          >
            {showAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAnswers ? 'إخفاء الإجابات النموذجية' : 'إظهار الإجابات النموذجية'}
          </button>
        </div>

        {stampSuccess && (
          <p className="text-sm font-bold text-[#15803D] inline-flex items-center gap-1.5">
            <Check className="w-4 h-4" />
            تم تجهيز وتحميل ملف الملخص PDF وبصورتك على جميع الصفحات الـ 47 بنجاح!
          </p>
        )}
        {stampError && <p className="text-sm font-bold text-[#B91C1C]">{stampError}</p>}
      </section>

      {/* Unit Filter Tabs */}
      <nav
        aria-label="تصفية الوحدات"
        className="no-print flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        <button
          type="button"
          onClick={() => setUnitFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            unitFilter === 'all'
              ? 'bg-[#18221E] text-white'
              : 'bg-white border border-[#E2E6E1] text-[#51605A] hover:text-[#18221E]'
          }`}
        >
          جميع الوحدات ({ALL_LESSONS.length})
        </button>
        {ALL_UNITS.map((unit) => (
          <button
            key={unit.id}
            type="button"
            onClick={() => setUnitFilter(unit.id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              unitFilter === unit.id
                ? 'text-white'
                : 'bg-white border border-[#E2E6E1] text-[#51605A] hover:text-[#18221E]'
            }`}
            style={unitFilter === unit.id ? { backgroundColor: unit.color } : undefined}
          >
            {unit.number}. {unit.shortTitle}
          </button>
        ))}
      </nav>

      {/* Every Summary Lesson Page with Student Photo */}
      <div className="space-y-6">
        {visibleLessons.map((lesson, idx) => (
          <article
            key={lesson.id}
            className="print-page bg-white border border-[#E2E6E1] rounded-2xl overflow-hidden"
          >
            {/* Authentic unit color band with student photo embedded on EVERY page */}
            <div
              className="px-6 py-4 text-white flex items-center justify-between gap-4"
              style={{ backgroundColor: lesson.unit.color }}
            >
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs text-white/85 font-medium">
                  {lesson.unit.title} <span aria-hidden="true">·</span> صفحة {idx + 1} من{' '}
                  {visibleLessons.length}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold truncate">
                  {lesson.code} {lesson.title}
                </h2>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-left text-xs text-white/95">
                  <p className="font-bold">{STUDENT_NAME}</p>
                  <p className="tabular-nums text-white/80">ص {lesson.pdfPage} من الملخص</p>
                </div>
                <StudentPortrait
                  size="md"
                  shape={stampShape}
                  className={stampShape === 'cutout' ? '' : 'ring-2 ring-white/85'}
                />
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              {lesson.diagram && <ScienceDiagram id={lesson.diagram} accent={lesson.unit.color} />}

              <div className="divide-y divide-[#EDF0EC]">
                {lesson.summaryItems.map((item) => (
                  <div key={item.questionNum} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <p className="font-display font-bold text-base text-[#18221E] leading-relaxed">
                      <span
                        className="inline-block ml-2 font-mono tabular-nums"
                        style={{ color: lesson.unit.color }}
                      >
                        {item.questionNum}.
                      </span>
                      {item.prompt}
                    </p>
                    {item.options && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pr-6 text-sm text-[#40504A]">
                        {item.options.map((opt) => (
                          <li key={opt}>{opt}</li>
                        ))}
                      </ul>
                    )}
                    {showAnswers && (
                      <p className="pr-6 text-sm font-bold text-[#14532D] pt-1">
                        الإجابة النموذجية: <span className="font-medium">{item.answer}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="no-print pt-4 border-t border-[#E2E6E1] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#64736D]">
                  الطالب: <strong className="text-[#18221E]">{STUDENT_NAME}</strong>{' '}
                  <span aria-hidden="true">·</span> أصل السؤال: ملخص علوم الصف السابع (أبو إلياس
                  الوضاحي)
                </p>
                <button
                  type="button"
                  onClick={() => onStartLessonQuiz(lesson.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white font-display font-bold text-xs hover:opacity-92 cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: lesson.unit.color }}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  اختبر نفسك في هذا الدرس
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
