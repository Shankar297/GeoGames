'use client';

import React from 'react';

interface FlagImageProps {
  iso2?: string;
  className?: string;
  alt?: string;
}

export const FlagImage: React.FC<FlagImageProps> = ({
  iso2 = '',
  className = 'w-24 h-16 sm:w-32 sm:h-20 object-cover rounded-xl shadow-md border border-slate-200',
  alt = 'Country flag'
}) => {
  const code = iso2.toLowerCase().trim();

  if (!code) {
    return <div className={`${className} bg-slate-200 flex items-center justify-center font-bold text-slate-400`}>🏳️</div>;
  }

  return (
    <img
      src={`https://flagcdn.com/w160/${code}.png`}
      srcSet={`https://flagcdn.com/w320/${code}.png 2x`}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        // Fallback if network offline
        (e.target as HTMLElement).style.display = 'none';
      }}
    />
  );
};
