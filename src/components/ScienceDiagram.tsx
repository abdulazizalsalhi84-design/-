import type { DiagramId } from '../types/science';

interface ScienceDiagramProps {
  id: DiagramId;
  accent?: string;
}

export function ScienceDiagram({ id, accent = '#0F766E' }: ScienceDiagramProps) {
  switch (id) {
    case 'flower':
      return (
        <DiagramFrame title="تركيب الزهرة">
          <svg viewBox="0 0 280 180" className="w-full max-w-[260px] h-auto" role="img" aria-label="رسم توضيحي لتركيب الزهرة">
            {/* Stem */}
            <path d="M140 142 V175" stroke="#2E7D32" strokeWidth="6" strokeLinecap="round" />
            {/* Sepals */}
            <path d="M140 144 Q112 140 94 126 Q116 125 138 134 Z" fill="#4CAF50" stroke="#1B5E20" strokeWidth="1.5" />
            <path d="M140 144 Q168 140 186 126 Q164 125 142 134 Z" fill="#4CAF50" stroke="#1B5E20" strokeWidth="1.5" />
            {/* Petals */}
            <path d="M135 130 C82 120 62 70 96 42 C116 26 130 62 136 108" fill="#FCE7F3" stroke="#BE185D" strokeWidth="1.5" />
            <path d="M145 130 C198 120 218 70 184 42 C164 26 150 62 144 108" fill="#FCE7F3" stroke="#BE185D" strokeWidth="1.5" />
            {/* Ovary + ovules */}
            <ellipse cx="140" cy="116" rx="22" ry="26" fill="#E8F5E9" stroke="#2E7D32" strokeWidth="2" />
            <circle cx="133" cy="112" r="4.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.2" />
            <circle cx="147" cy="112" r="4.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.2" />
            <circle cx="133" cy="126" r="4.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.2" />
            <circle cx="147" cy="126" r="4.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1.2" />
            {/* Style & Stigma */}
            <rect x="135" y="54" width="10" height="40" rx="4" fill="#A5D6A7" stroke="#2E7D32" strokeWidth="1.5" />
            <ellipse cx="140" cy="50" rx="14" ry="7" fill="#66BB6A" stroke="#1B5E20" strokeWidth="1.5" />
            {/* Stamens */}
            <path d="M122 108 Q106 86 104 58" fill="none" stroke="#854D0E" strokeWidth="2" />
            <ellipse cx="104" cy="54" rx="8" ry="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.3" />
            <path d="M158 108 Q174 86 176 58" fill="none" stroke="#854D0E" strokeWidth="2" />
            <ellipse cx="176" cy="54" rx="8" ry="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.3" />
            {/* Labels */}
            <text x="20" y="56" fontSize="11" fill="#18221E" fontWeight="600">المتك (السداة)</text>
            <line x1="88" y1="54" x2="96" y2="54" stroke="#51605A" strokeWidth="1" />
            <text x="198" y="42" fontSize="11" fill="#18221E" fontWeight="600">الميسم</text>
            <line x1="154" y1="48" x2="195" y2="40" stroke="#51605A" strokeWidth="1" />
            <text x="208" y="118" fontSize="11" fill="#18221E" fontWeight="600">المبيض</text>
            <line x1="162" y1="116" x2="204" y2="115" stroke="#51605A" strokeWidth="1" />
            <text x="16" y="132" fontSize="11" fill="#18221E" fontWeight="600">السبلة</text>
            <line x1="50" y1="130" x2="98" y2="132" stroke="#51605A" strokeWidth="1" />
          </svg>
        </DiagramFrame>
      );

    case 'skeleton':
      return (
        <DiagramFrame title="الهيكل العظمي للإنسان">
          <svg viewBox="0 0 260 190" className="w-full max-w-[240px] h-auto" role="img" aria-label="رسم توضيحي للهيكل العظمي">
            {/* Skull */}
            <ellipse cx="130" cy="28" rx="16" ry="18" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
            <circle cx="124" cy="26" r="2.8" fill="#334155" />
            <circle cx="136" cy="26" r="2.8" fill="#334155" />
            {/* Spine */}
            <line x1="130" y1="46" x2="130" y2="108" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
            {/* Ribcage */}
            <ellipse cx="130" cy="74" rx="26" ry="22" fill="none" stroke="#334155" strokeWidth="2.5" />
            <path d="M108 66 Q130 74 152 66 M106 76 Q130 84 154 76 M110 86 Q130 92 150 86" fill="none" stroke="#475569" strokeWidth="2" />
            {/* Arms */}
            <path d="M104 56 L82 92 L78 122" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <path d="M156 56 L178 92 L182 122" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            {/* Pelvis */}
            <path d="M110 108 Q130 120 150 108 Q146 126 130 124 Q114 126 110 108 Z" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
            {/* Legs */}
            <path d="M118 122 L114 154 L112 180" fill="none" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M142 122 L146 154 L148 180" fill="none" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
            {/* Numbered markers matching PDF */}
            <line x1="60" y1="24" x2="112" y2="24" stroke={accent} strokeWidth="1.5" />
            <text x="48" y="28" fontSize="12" fontWeight="700" fill={accent}>1</text>
            <line x1="60" y1="74" x2="100" y2="74" stroke={accent} strokeWidth="1.5" />
            <text x="48" y="78" fontSize="12" fontWeight="700" fill={accent}>2</text>
            <line x1="60" y1="112" x2="106" y2="112" stroke={accent} strokeWidth="1.5" />
            <text x="48" y="116" fontSize="12" fontWeight="700" fill={accent}>3</text>
            <line x1="60" y1="148" x2="111" y2="148" stroke={accent} strokeWidth="1.5" />
            <text x="48" y="152" fontSize="12" fontWeight="700" fill={accent}>4</text>
            <text x="195" y="28" fontSize="11" fill="#475569">الجمجمة</text>
            <text x="195" y="78" fontSize="11" fill="#475569">القفص الصدري</text>
            <text x="195" y="118" fontSize="11" fill="#475569">الحوض</text>
            <text x="195" y="152" fontSize="11" fill="#475569">الفخذ</text>
          </svg>
        </DiagramFrame>
      );

    case 'arm-muscles':
      return (
        <DiagramFrame title="العضلتان المتضادتان في الذراع عند ثني المرفق">
          <svg viewBox="0 0 280 155" className="w-full max-w-[260px] h-auto" role="img" aria-label="عضلتا الذراع">
            {/* Upper arm + forearm bone */}
            <path d="M55 60 L150 112 L215 48" fill="none" stroke="#CBD5E1" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M55 60 L150 112 L215 48" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Biceps contracted */}
            <path d="M78 55 Q116 32 146 84 Q112 86 78 55 Z" fill="#DC2626" opacity="0.85" stroke="#991B1B" strokeWidth="1.5" />
            {/* Triceps relaxed */}
            <path d="M70 74 Q102 120 144 114 Q110 92 70 74 Z" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1.5" />
            <text x="72" y="28" fontSize="11" fontWeight="700" fill="#991B1B">ذات الرأسين (تنقبض)</text>
            <line x1="114" y1="34" x2="114" y2="54" stroke="#991B1B" strokeWidth="1.2" />
            <text x="45" y="140" fontSize="11" fontWeight="600" fill="#7F1D1D">ذات الثلاثة رؤوس (تنبسط)</text>
            <line x1="106" y1="126" x2="106" y2="106" stroke="#7F1D1D" strokeWidth="1.2" />
            <circle cx="150" cy="112" r="7" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <text x="164" y="122" fontSize="10.5" fill="#334155">المرفق</text>
          </svg>
        </DiagramFrame>
      );

    case 'particles':
      return (
        <DiagramFrame title="ترتيب الجزيئات في حالات المادة الثلاث">
          <svg viewBox="0 0 320 115" className="w-full max-w-[310px] h-auto" role="img" aria-label="حالات المادة">
            {/* Solid */}
            <rect x="12" y="14" width="84" height="72" rx="6" fill="#FFFFFF" stroke="#1D68B0" strokeWidth="1.6" />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <circle key={`s-${r}-${c}`} cx={32 + c * 22} cy={30 + r * 20} r="7.5" fill="#BFDBFE" stroke="#1D68B0" strokeWidth="1.4" />
              ))
            )}
            <text x="54" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18221E">صلبة</text>
            {/* Arrow */}
            <text x="108" y="53" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D68B0">←</text>
            {/* Liquid */}
            <rect x="118" y="14" width="84" height="72" rx="6" fill="#FFFFFF" stroke="#1D68B0" strokeWidth="1.6" />
            {[
              [136, 40], [156, 36], [178, 44], [142, 60], [164, 58], [184, 66], [134, 74], [158, 75],
            ].map(([x, y], i) => (
              <circle key={`l-${i}`} cx={x} cy={y} r="7" fill="#93C5FD" stroke="#1D68B0" strokeWidth="1.4" />
            ))}
            <text x="160" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18221E">سائلة</text>
            {/* Arrow */}
            <text x="214" y="53" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D68B0">←</text>
            {/* Gas */}
            <rect x="224" y="14" width="84" height="72" rx="6" fill="#FFFFFF" stroke="#1D68B0" strokeWidth="1.6" />
            {[[242, 30], [286, 28], [262, 56], [244, 72], [290, 70]].map(([x, y], i) => (
              <circle key={`g-${i}`} cx={x} cy={y} r="6.5" fill="#DBEAFE" stroke="#1D68B0" strokeWidth="1.4" />
            ))}
            <text x="266" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#18221E">غازية</text>
          </svg>
        </DiagramFrame>
      );

    case 'diffusion':
      return (
        <DiagramFrame title="انتشار الجزيئات داخل كأس ماء">
          <svg viewBox="0 0 180 135" className="w-full max-w-[175px] h-auto" role="img" aria-label="كأس الانتشار">
            <path d="M46 18 L54 114 Q55 122 64 122 H116 Q125 122 126 114 L134 18" fill="#EFF6FF" stroke="#1D68B0" strokeWidth="2.5" />
            <ellipse cx="90" cy="36" rx="40" ry="6" fill="#BFDBFE" stroke="#60A5FA" strokeWidth="1.2" />
            {[
              [70, 56], [104, 52], [86, 68], [66, 84], [112, 78], [88, 94], [74, 108], [104, 106], [90, 114], [118, 96],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" fill="#1E3A8A" />
            ))}
          </svg>
        </DiagramFrame>
      );

    case 'syringe':
      return (
        <DiagramFrame title="ضغط الغاز داخل محقنة مغلقة">
          <svg viewBox="0 0 280 95" className="w-full max-w-[265px] h-auto" role="img" aria-label="محقنة الغاز">
            {/* Plunger handle */}
            <rect x="26" y="32" width="12" height="32" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <rect x="38" y="42" width="52" height="12" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
            {/* Barrel */}
            <rect x="90" y="24" width="130" height="48" rx="4" fill="#EFF6FF" stroke="#1D68B0" strokeWidth="2" />
            {/* Piston */}
            <rect x="92" y="26" width="12" height="44" fill="#334155" />
            {/* Stopper */}
            <rect x="220" y="40" width="26" height="16" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
            <rect x="246" y="36" width="14" height="24" rx="2" fill="#DC2626" opacity="0.85" />
            {/* Gas dots */}
            {[[124, 38], [150, 58], [176, 36], [198, 54], [138, 48], [186, 46]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.5" fill="#1D68B0" />
            ))}
            <text x="58" y="22" fontSize="11" fontWeight="700" fill="#18221E">مكبس ←</text>
            <text x="158" y="88" fontSize="11" fontWeight="700" fill="#1D68B0" textAnchor="middle">غاز محصور</text>
            <text x="248" y="28" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">سدادة</text>
          </svg>
        </DiagramFrame>
      );

    case 'convection':
      return (
        <DiagramFrame title="تيارات الحمل الحراري لمكيف الهواء في الغرفة">
          <svg viewBox="0 0 260 140" className="w-full max-w-[245px] h-auto" role="img" aria-label="الحمل الحراري في الغرفة">
            <rect x="28" y="22" width="204" height="98" rx="4" fill="#FCF3EB" stroke="#9A3412" strokeWidth="2" />
            <rect x="44" y="30" width="58" height="18" rx="3" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.5" />
            <text x="73" y="43" textAnchor="middle" fontSize="10" fill="#FFFFFF" fontWeight="700">مكيف</text>
            {/* Cold arrow down */}
            <path d="M106 42 H186 V96" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="4 3" />
            <polygon points="186,104 180,93 192,93" fill="#0284C7" />
            <text x="155" y="36" fontSize="10.5" fontWeight="700" fill="#0369A1">هواء بارد يهبط</text>
            {/* Warm arrow up */}
            <path d="M168 106 H66 V62" fill="none" stroke="#C96A14" strokeWidth="2.5" />
            <polygon points="66,54 60,65 72,65" fill="#C96A14" />
            <text x="112" y="100" fontSize="10.5" fontWeight="700" fill="#9A3412">هواء دافئ يرتفع</text>
          </svg>
        </DiagramFrame>
      );

    case 'radiation':
      return (
        <DiagramFrame title="امتصاص الإشعاع الحراري (كأس أسود مغطى ومفتوح)">
          <svg viewBox="0 0 240 120" className="w-full max-w-[230px] h-auto" role="img" aria-label="كأسان أسودان">
            <polygon points="44,32 100,32 90,94 54,94" fill="#18221E" />
            <rect x="38" y="24" width="68" height="8" rx="2" fill="#475569" />
            <text x="72" y="112" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#18221E">كأس أسود مغطى</text>
            <polygon points="140,32 196,32 186,94 150,94" fill="#18221E" />
            <ellipse cx="168" cy="32" rx="28" ry="4" fill="#64748B" />
            <text x="168" y="112" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#18221E">كأس أسود مفتوح</text>
          </svg>
        </DiagramFrame>
      );

    case 'sneezing':
      return (
        <DiagramFrame title="انتقال الكائنات الدقيقة عبر الرذاذ والوقاية منه">
          <svg viewBox="0 0 260 115" className="w-full max-w-[245px] h-auto" role="img" aria-label="السعال والعطاس">
            <circle cx="64" cy="40" r="18" fill="#FEE2E2" stroke="#991B1B" strokeWidth="1.8" />
            <path d="M40 100 Q44 62 64 62 Q84 62 88 100" fill="#FECACA" stroke="#991B1B" strokeWidth="1.8" />
            {/* Droplets */}
            {[
              [90, 44], [98, 38], [104, 48], [96, 54], [112, 42],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2.8" fill="#B91C1C" />
            ))}
            <text x="64" y="112" textAnchor="middle" fontSize="10.5" fill="#991B1B" fontWeight="600">عطاس مكشوف</text>
            <text x="130" y="56" textAnchor="middle" fontSize="18" fontWeight="700" fill="#2E7D32">←</text>
            <circle cx="192" cy="40" r="18" fill="#DCFCE7" stroke="#166534" strokeWidth="1.8" />
            <path d="M168 100 Q172 62 192 62 Q212 62 216 100" fill="#BBF7D0" stroke="#166534" strokeWidth="1.8" />
            <rect x="171" y="42" width="16" height="10" rx="4" fill="#FFFFFF" stroke="#166534" strokeWidth="1.4" />
            <text x="192" y="112" textAnchor="middle" fontSize="10.5" fill="#166534" fontWeight="600">تغطية الفم والأنف</text>
          </svg>
        </DiagramFrame>
      );

    case 'plant-cell':
      return (
        <DiagramFrame title="تركيب الخلية النباتية">
          <svg viewBox="0 0 250 155" className="w-full max-w-[235px] h-auto" role="img" aria-label="الخلية النباتية">
            {/* Cell wall */}
            <rect x="64" y="16" width="96" height="122" rx="14" fill="#DCFCE7" stroke="#166534" strokeWidth="5" />
            {/* Cell membrane */}
            <rect x="72" y="24" width="80" height="106" rx="10" fill="#F0FDF4" stroke="#22C55E" strokeWidth="1.5" />
            {/* Vacuole */}
            <rect x="92" y="40" width="42" height="72" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            {/* Nucleus */}
            <circle cx="84" cy="70" r="10" fill="#334155" />
            {/* Chloroplasts */}
            <ellipse cx="136" cy="34" rx="8" ry="4.5" fill="#16A34A" />
            <ellipse cx="136" cy="118" rx="8" ry="4.5" fill="#16A34A" />
            <ellipse cx="90" cy="118" rx="8" ry="4.5" fill="#16A34A" />
            <ellipse cx="86" cy="36" rx="8" ry="4.5" fill="#16A34A" />
            {/* Labels */}
            <line x1="160" y1="30" x2="188" y2="30" stroke="#18221E" strokeWidth="1.2" />
            <text x="193" y="34" fontSize="11" fontWeight="600" fill="#18221E">A جدار خلوي</text>
            <line x1="144" y1="54" x2="188" y2="54" stroke="#18221E" strokeWidth="1.2" />
            <text x="193" y="58" fontSize="11" fontWeight="600" fill="#18221E">B فجوة</text>
            <line x1="94" y1="74" x2="188" y2="82" stroke="#18221E" strokeWidth="1.2" />
            <text x="193" y="86" fontSize="11" fontWeight="600" fill="#18221E">C نواة</text>
            <line x1="144" y1="118" x2="188" y2="112" stroke="#18221E" strokeWidth="1.2" />
            <text x="193" y="116" fontSize="11" fontWeight="600" fill="#18221E">D بلاستيدة</text>
          </svg>
        </DiagramFrame>
      );

    case 'soil':
      return (
        <DiagramFrame title="تجربة نفاذية الماء في أنواع التربة">
          <svg viewBox="0 0 260 130" className="w-full max-w-[245px] h-auto" role="img" aria-label="أقماع التربة والماء">
            {/* Funnel 1 (Clay) */}
            <polygon points="40,22 96,22 74,60 62,60" fill="#A16207" opacity="0.5" stroke="#784F2A" strokeWidth="1.8" />
            <rect x="60" y="60" width="16" height="46" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
            <rect x="61" y="92" width="14" height="13" fill="#60A5FA" />
            <text x="68" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#18221E">تربة طينية</text>
            {/* Funnel 2 (Sand) */}
            <polygon points="164,22 220,22 198,60 186,60" fill="#FDE68A" stroke="#B45309" strokeWidth="1.8" />
            <rect x="184" y="60" width="16" height="46" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
            <rect x="185" y="72" width="14" height="33" fill="#60A5FA" />
            <text x="192" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#18221E">تربة رملية</text>
            <text x="130" y="88" textAnchor="middle" fontSize="10.5" fill="#1D68B0" fontWeight="700">ماء متجمع</text>
          </svg>
        </DiagramFrame>
      );

    case 'earth-layers':
      return (
        <DiagramFrame title="طبقات باطن الأرض">
          <svg viewBox="0 0 250 150" className="w-full max-w-[235px] h-auto" role="img" aria-label="طبقات الأرض">
            <circle cx="95" cy="76" r="58" fill="#784F2A" stroke="#451A03" strokeWidth="2.5" />
            <circle cx="95" cy="76" r="46" fill="#DC2626" opacity="0.82" />
            <circle cx="95" cy="76" r="28" fill="#F59E0B" />
            <circle cx="95" cy="76" r="14" fill="#FEF08A" />
            <line x1="153" y1="76" x2="178" y2="34" stroke="#18221E" strokeWidth="1.2" />
            <text x="182" y="38" fontSize="11" fontWeight="600" fill="#18221E">A القشرة</text>
            <line x1="138" y1="68" x2="178" y2="62" stroke="#18221E" strokeWidth="1.2" />
            <text x="182" y="66" fontSize="11" fontWeight="600" fill="#18221E">B الوشاح</text>
            <line x1="120" y1="78" x2="178" y2="90" stroke="#18221E" strokeWidth="1.2" />
            <text x="182" y="94" fontSize="11" fontWeight="600" fill="#18221E">C اللب الخارجي</text>
            <line x1="106" y1="84" x2="178" y2="118" stroke="#18221E" strokeWidth="1.2" />
            <text x="182" y="122" fontSize="11" fontWeight="600" fill="#18221E">اللب الداخلي</text>
          </svg>
        </DiagramFrame>
      );

    case 'earth-orbit':
      return (
        <DiagramFrame title="دوران الأرض حول الشمس">
          <svg viewBox="0 0 260 120" className="w-full max-w-[245px] h-auto" role="img" aria-label="مدار الأرض">
            <ellipse cx="130" cy="60" rx="88" ry="38" fill="none" stroke="#554090" strokeWidth="1.8" strokeDasharray="5 4" />
            <circle cx="130" cy="60" r="18" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <text x="130" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">الشمس</text>
            <circle cx="218" cy="60" r="10" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.5" />
            <text x="218" y="88" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#18221E">الأرض</text>
            <text x="130" y="16" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#554090">اتجاه الدوران ↺</text>
          </svg>
        </DiagramFrame>
      );

    case 'planet-graphs':
      return (
        <DiagramFrame title="العلاقة بين البُعد عن الشمس ومدة الدوران">
          <svg viewBox="0 0 220 115" className="w-full max-w-[210px] h-auto" role="img" aria-label="رسم بياني للكواكب">
            <line x1="48" y1="88" x2="196" y2="88" stroke="#334155" strokeWidth="2" />
            <line x1="48" y1="88" x2="48" y2="16" stroke="#334155" strokeWidth="2" />
            <path d="M56 80 Q116 68 184 22" fill="none" stroke="#554090" strokeWidth="2.8" />
            <circle cx="76" cy="74" r="3.5" fill="#554090" />
            <circle cx="116" cy="60" r="3.5" fill="#554090" />
            <circle cx="152" cy="42" r="3.5" fill="#554090" />
            <circle cx="182" cy="24" r="3.5" fill="#554090" />
            <text x="122" y="106" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">البُعد عن الشمس</text>
            <text x="18" y="54" fontSize="10.5" fontWeight="600" fill="#334155" textAnchor="middle" transform="rotate(-90 18 54)">مدة الدوران</text>
          </svg>
        </DiagramFrame>
      );
  }
}

function DiagramFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="my-4 p-4 bg-[#FAFBFA] border border-[#E2E6E1] rounded-xl flex flex-col items-center gap-2">
      {children}
      <figcaption className="text-xs text-[#51605A] font-medium">{title}</figcaption>
    </figure>
  );
}
