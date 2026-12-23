import { useState, type ImgHTMLAttributes } from 'react';
import { assetUrl } from '@/lib/asset-url';

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  priority?: boolean;
}

const WIDTHS = [400, 800, 1200, 1600];

// Netlify resizes photos on the fly. Not available while developing or on static hosts like GitHub Pages.
const useNetlifyCdn = !import.meta.env.DEV && import.meta.env.VITE_DISABLE_NETLIFY_CDN !== 'true';

const ResponsiveImage = ({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  ...props
}: ResponsiveImageProps) => {
  // If a resized version can't be loaded, show the original file.
  const [showOriginal, setShowOriginal] = useState(false);

  const srcSet =
    useNetlifyCdn && !showOriginal && src.startsWith('/projects/')
      ? WIDTHS.map(w => `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&fm=webp&q=80 ${w}w`).join(', ')
      : undefined;

  return (
    <img
      src={assetUrl(src)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setShowOriginal(true)}
      {...props}
    />
  );
};

export default ResponsiveImage;
