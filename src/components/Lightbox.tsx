import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Project } from '../../plugins/content/schema';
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

  const step = (by: number) => onChange((index + by + photos.length) % photos.length);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  // Closing the dialog itself (instead of just removing it) puts the keyboard focus back on the photo that was clicked.
  const close = () => dialog.current?.close();

  const closeOnBackground = (e: MouseEvent) => {
    if (e.target === e.currentTarget) close();
  };

  return (
    <dialog
      ref={dialog}
      aria-label={`${project.title} photos`}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none bg-black/95 text-white flex flex-col justify-between p-4 md:p-8 animate-fade-in select-none"
    >
      <div className="flex justify-between items-center text-white/80 z-10">
        <span className="text-xs uppercase tracking-widest">
          Photo {index + 1} of {photos.length}
        </span>
        <button onClick={close} className="p-2 text-white/80 hover:text-white transition-colors" aria-label="Close photos">
          <X size={26} />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center overflow-hidden my-4" onClick={closeOnBackground}>
        <img
          src={assetUrl(photos[index].src)}
          alt={`${project.title} - Photo ${index + 1}`}
          className="max-h-[82vh] max-w-[92vw] object-contain transition-opacity duration-300"
        />
        {photos.length > 1 && (
          <>
            <button
              onClick={() => step(-1)}
              className="absolute left-2 md:left-6 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 rounded-full transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={() => step(1)}
              className="absolute right-2 md:right-6 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 rounded-full transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight size={28} />
            </button>
          </>
        )}
      </div>

      <div className="text-center text-white/60 text-xs">
        {project.title} — {project.location}
      </div>
    </dialog>
  );
};

export default Lightbox;
