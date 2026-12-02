import React, { useState } from 'react';

export type FieldingLogoSize = 'sm' | 'md' | 'lg' | 'xl';
export type FieldingLogoVariant = 'full' | 'emblem' | 'lockup-dark';

interface FieldingLogoProps {
  size?: FieldingLogoSize;
  variant?: FieldingLogoVariant;
  className?: string;
}

const SIZE_MAP: Record<'emblem' | 'full', Record<FieldingLogoSize, string>> = {
  emblem: {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  },
  full: {
    sm: 'h-10 w-auto',
    md: 'h-14 w-auto',
    lg: 'h-20 w-auto',
    xl: 'h-28 w-auto',
  },
};

export const FieldingLogo: React.FC<FieldingLogoProps> = ({
  size = 'md',
  variant = 'full',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (variant === 'lockup-dark') {
    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 p-2 shadow-sm flex items-center justify-center ring-2 ring-[#d6a427]/60">
          <img
            src="./images/fielding-icon.svg"
            alt="Escudo Colegio Fielding Bolivia"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="mt-3 text-center">
          <span className="block font-heading text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9ac29d]">
            Colegio
          </span>
          <span className="block font-heading text-base sm:text-lg font-extrabold tracking-[0.14em] text-white leading-tight">
            FIELDING
          </span>
          <span className="block font-heading text-[10px] font-bold tracking-[0.24em] text-[#d6a427] mt-0.5">
            BOLIVIA
          </span>
        </div>
      </div>
    );
  }

  const src = variant === 'full' ? './images/fielding-logo.svg' : './images/fielding-icon.svg';
  const sizeCls = SIZE_MAP[variant][size];

  if (imgFailed) {
    return (
      <div
        className={`inline-flex items-center gap-2 font-heading font-extrabold text-[#1b4e23] ${className}`}
        aria-label="Colegio Fielding Bolivia"
      >
        <span className="w-9 h-9 rounded-full bg-[#266b31] text-white flex items-center justify-center text-xs">
          FB
        </span>
        <span className="text-sm tracking-wide">COLEGIO FIELDING BOLIVIA</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt="Colegio Fielding Bolivia"
      className={`${sizeCls} object-contain select-none ${className}`}
      onError={() => setImgFailed(true)}
    />
  );
};
