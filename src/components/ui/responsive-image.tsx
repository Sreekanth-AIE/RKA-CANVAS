import React, { useState } from 'react';

interface ResponsiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackSrc?: string;
  alt: string;
  aspectRatio?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  fallbackSrc,
  alt,
  aspectRatio,
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const isDev = import.meta.env.DEV;

  // Build Netlify Image CDN srcSet for production
  const getCdnUrl = (path: string, width: number) => {
    if (isDev || !path.startsWith('/projects/')) {
      return path;
    }
    return `/.netlify/images?url=${encodeURIComponent(path)}&w=${width}&fm=webp&q=80`;
  };

  const srcSet = !isDev && src.startsWith('/projects/')
    ? `${getCdnUrl(src, 400)} 400w, ${getCdnUrl(src, 800)} 800w, ${getCdnUrl(src, 1200)} 1200w, ${getCdnUrl(src, 1600)} 1600w`
    : undefined;

  const currentSrc = hasError && fallbackSrc ? fallbackSrc : src;

  return (
    <img
      src={currentSrc}
      srcSet={hasError ? undefined : srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => {
        if (!hasError && fallbackSrc) {
          setHasError(true);
        }
      }}
      className={className}
      {...props}
    />
  );
};

export default ResponsiveImage;
