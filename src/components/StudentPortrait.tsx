import { useEffect, useState } from 'react';
import { User } from 'lucide-react';
import { STUDENT_NAME, STUDENT_PHOTO_URL } from '../types/science';
import { getTransparentPortraitUrl } from '../utils/transparentPortrait';

interface StudentPortraitProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'hero';
  mood?: 'idle' | 'correct' | 'wrong' | 'celebrate';
  shape?: 'circle' | 'rounded' | 'cutout';
  className?: string;
  alt?: string;
}

const SIZE_CLASSES: Record<NonNullable<StudentPortraitProps['size']>, string> = {
  xs: 'w-9 h-9',
  sm: 'w-12 h-12',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
  hero: 'w-full h-full min-h-[340px] lg:min-h-[430px]',
};

const MOOD_RING: Record<NonNullable<StudentPortraitProps['mood']>, string> = {
  idle: 'ring-2 ring-[#0F766E]/25',
  correct: 'ring-3 ring-[#15803D]',
  wrong: 'ring-3 ring-[#B91C1C]',
  celebrate: 'ring-4 ring-[#C96A14]',
};

export function StudentPortrait({
  size = 'md',
  mood = 'idle',
  shape = 'cutout',
  className = '',
  alt = `صورة الطالب ${STUDENT_NAME}`,
}: StudentPortraitProps) {
  const [src, setSrc] = useState<string>(STUDENT_PHOTO_URL);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getTransparentPortraitUrl().then((url) => {
      if (active) setSrc(url);
    });
    return () => {
      active = false;
    };
  }, []);

  if (shape === 'cutout' || size === 'hero') {
    return (
      <div
        className={`relative shrink-0 flex items-end justify-center overflow-hidden ${SIZE_CLASSES[size]} ${className}`}
      >
        {failed ? (
          <div className="w-full h-full flex items-center justify-center text-[#0F766E]">
            <User className="w-1/2 h-1/2 stroke-[1.5]" />
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={
              size === 'hero'
                ? 'w-full h-full object-contain object-bottom drop-shadow-[0_10px_22px_rgba(15,31,27,0.14)] pt-4'
                : 'w-full h-full object-contain object-bottom scale-[1.55] origin-[50%_18%]'
            }
          />
        )}
      </div>
    );
  }

  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

  return (
    <div
      className={`relative overflow-hidden shrink-0 ${SIZE_CLASSES[size]} ${shapeClass} ${MOOD_RING[mood]} transition-all duration-200 bg-transparent ${className}`}
    >
      {failed ? (
        <div className="w-full h-full flex flex-col items-center justify-center text-[#0F766E] p-2 text-center">
          <User className="w-1/2 h-1/2 stroke-[1.5]" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain object-top scale-[1.85] origin-[50%_16%]"
        />
      )}
    </div>
  );
}
