import {useState} from 'react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fit = 'cover',
  fallbackTitle,
  loading = 'lazy',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE5DC] via-[#F7F2EC] to-[#DCD0C2] p-6 text-center ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#9A8978]"
        >
          <rect x="4" y="8" width="40" height="32" stroke="currentColor" strokeWidth="1.2" />
          <rect x="10" y="14" width="28" height="20" stroke="currentColor" strokeWidth="1.2" />
          <path d="M4 8L10 14M44 8L38 14M4 40L10 34M44 40L38 34" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-serif text-lg text-[#25211D]">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EDE5DC] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        } transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
