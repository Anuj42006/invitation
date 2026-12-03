 import React, { useState } from 'react';

/**
 * Editorial image container with fine antique-gold hairline border
 * and a graceful royal monogram fallback if an image has not been supplied yet.
 */
export function EditorialImage({
  src,
  alt,
  fallbackLabel = 'Portrait',
  aspectClass = 'aspect-[3/4]',
  width,
  height,
  className = '',
  imgClassName = '',
  priority = false,
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-beige border border-gold/45 ${aspectClass} ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover object-center transition-transform duration-1000 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-beige px-6 text-center">
          <div className="h-12 w-12 rounded-full border border-gold/60 flex items-center justify-center mb-3">
            <span className="font-script text-2xl text-maroon">V &amp; M</span>
          </div>
          <p className="type-eyebrow text-gold-dark text-[11px]">{fallbackLabel}</p>
        </div>
      )}
      {/* Subtle inner hairline inset frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-ivory/35"
      />
    </div>
  );
}

export default EditorialImage;
