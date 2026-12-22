import { useState } from 'react';
import { Droplets } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF2F5] via-[#E4EBEF] to-[#D8E3E9] text-[#0E5A7A] p-6 text-center ${className}`}
      >
        <Droplets className="w-8 h-8 mb-2 opacity-70" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm font-medium text-[#334155] max-w-[24ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="eager"
    />
  );
}
