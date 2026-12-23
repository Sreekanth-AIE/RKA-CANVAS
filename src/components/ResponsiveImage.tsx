import { useState, type ImgHTMLAttributes } from 'react';
import { assetUrl } from '@/lib/asset-url';

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  priority?: boolean;
}

// Netlify resizes photos on the fly. The GitHub Pages previews can't, so they are published with ready-made
// smaller copies and built with VITE_PHOTO_SIZES=files. While developing, the original file is used.
const readyMade = import.meta.env.VITE_PHOTO_SIZES === 'files';
const WIDTHS = readyMade ? [800, 1600] : [400, 800, 1200, 1600, 2400];

const resized = (src: string, width: number) =>
  readyMade
    ? assetUrl(src.replace('.webp', `-${width}.webp`))
    : `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp&q=80`;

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
    !import.meta.env.DEV && !showOriginal && src.startsWith('/projects/')
      ? WIDTHS.map(w => `${resized(src, w)} ${w}w`).join(', ')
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
