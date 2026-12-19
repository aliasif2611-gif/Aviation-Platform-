import { useState } from 'react';
import { Plane } from 'lucide-react';

interface AviationImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function AviationImage({ src, alt, className = 'w-full h-full object-cover' }: AviationImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-soft-blue-surface via-light-surface-container to-light-surface-container-highest text-brand-navy/70 p-4 ${className}`}
      >
        <Plane className="w-8 h-8 mb-2 stroke-[1.5]" aria-hidden="true" />
        <span className="text-xs font-medium text-center line-clamp-2 max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
