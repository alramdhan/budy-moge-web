import {useState} from 'react';
import {EagleMark} from './EagleMark';

interface ImageFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ImageFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  priority = false,
}: ImageFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#17171B] via-[#111114] to-[#1D160F] border border-white/10 p-6 text-center ${className}`}
      >
        <EagleMark className="w-12 h-8 text-[#D97706]" />
        <span className="text-xs font-medium tracking-wide text-[#A19E95]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#131316] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
