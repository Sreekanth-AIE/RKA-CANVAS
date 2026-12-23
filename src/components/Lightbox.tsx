import { useEffect, useRef, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Project } from '../../plugins/content/schema';
import ZoomablePhoto from '@/components/ZoomablePhoto';
import { assetUrl } from '@/lib/asset-url';

interface LightboxProps {
  project: Project;
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

// Full-screen, uncropped photo viewer. The browser's own <dialog> keeps the keyboard focus inside and closes on Escape.
const Lightbox = ({ project, index, onChange, onClose }: LightboxProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const { photos } = project;

  useEffect(() => {
    dialog.current?.showModal();
    document.body.classList.add('overflow-hidden');
    return () => document.body.classList.remove('overflow-hidden');
  }, []);

  // The next photo is loaded early, so it is there when the visitor moves on.
  const next = photos[(index + 1) % photos.length].src;
  useEffect(() => {
    new Image().src = assetUrl(next);
  }, [next]);

  const step = (by: number) => onChange((index + by + photos.length) % photos.length);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  // Closing the dialog itself (instead of just removing it) puts the keyboard focus back on the photo that was clicked.
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-label={`${project.title} photos`}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none bg-black/95 text-white flex flex-col justify-between p-2 md:p-4 overflow-hidden animate-fade-in select-none"
    >
      <div className="flex justify-between items-center text-white/80 z-10">
        <span className="text-xs uppercase tracking-widest">
          Photo {index + 1} of {photos.length}
        </span>
        <button onClick={close} className="p-2 text-white/80 hover:text-white transition-colors" aria-label="Close photos">
          <X size={26} />
        </button>
      </div>

      <div className="flex-1 min-h-0 my-2">
        <ZoomablePhoto photo={photos[index]} onBackgroundClick={close}>
          {photos.length > 1 && (
            <>
              <button
                onClick={() => step(-1)}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 rounded-full transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                onClick={() => step(1)}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 rounded-full transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}
        </ZoomablePhoto>
      </div>

      <div className="text-center text-white/60 text-xs">
        {project.title}, {project.location}
        <span className="block mt-0.5 [@media(pointer:coarse)]:hidden">Scroll to zoom</span>
        <span className="hidden mt-0.5 [@media(pointer:coarse)]:block">Pinch to zoom</span>
      </div>
    </dialog>
  );
};

export default Lightbox;
