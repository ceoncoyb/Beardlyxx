import React from 'react';

interface SocialHandleRowProps {
  handle?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  textClassName?: string;
  iconClassName?: string;
}

export const XIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
  </svg>
);

const SIZE_MAP = {
  sm: {
    icon: 'w-[28px] h-[28px]',
    text: 'text-[28px]',
    iconGroupGap: 'gap-2.5',
    rowGap: 'gap-3',
  },
  md: {
    icon: 'w-[34px] h-[34px]',
    text: 'text-[34px]',
    iconGroupGap: 'gap-3',
    rowGap: 'gap-3.5',
  },
  lg: {
    icon: 'w-[40px] h-[40px]',
    text: 'text-[40px]',
    iconGroupGap: 'gap-3.5',
    rowGap: 'gap-4',
  },
  xl: {
    icon: 'w-[48px] h-[48px]',
    text: 'text-[48px]',
    iconGroupGap: 'gap-4',
    rowGap: 'gap-4',
  },
} as const;

const SocialHandleRow: React.FC<SocialHandleRowProps> = ({
  handle = '@BEARDLYREU',
  size = 'md',
  className = '',
  textClassName = '',
  iconClassName = '',
}) => {
  const s = SIZE_MAP[size];
  return (
    <div className={`inline-flex items-center ${s.rowGap} text-white poster-stroke-sm whitespace-nowrap shrink-0 ${className}`}>
      <span className={`inline-flex items-center ${s.iconGroupGap} shrink-0`}>
        <XIcon className={`${s.icon} block shrink-0 ${iconClassName}`} />
        <InstagramIcon className={`${s.icon} block shrink-0 ${iconClassName}`} />
      </span>
      <span
        className={`font-sans font-black ${s.text} tracking-[0.03em] uppercase leading-none ${textClassName}`}
      >
        {handle}
      </span>
    </div>
  );
};

export default SocialHandleRow;
