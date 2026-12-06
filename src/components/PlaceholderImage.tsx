import { useState } from 'react';

interface PlaceholderImageProps {
  src: string;
  alt: string;
  fallbackText: string;
  className?: string;
}

export function PlaceholderImage({
  src,
  alt,
  fallbackText,
  className,
}: PlaceholderImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="image-fallback" role="img" aria-label={alt}>
        <span>{fallbackText}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}
