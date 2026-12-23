import { useEffect, useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import type { Photo } from '../../plugins/content/schema';
import { assetUrl } from '@/lib/asset-url';

const MAX_ZOOM = 4;

interface ZoomablePhotoProps {
  photo: Photo;
  onBackgroundClick: () => void;
  /** Buttons on top of the photo. They are inside, so zooming also works when a finger is on one of them. */
  children?: ReactNode;
}

// The whole photo, as large as the space allows. The mouse wheel or two fingers zoom, dragging moves the zoomed photo.
const ZoomablePhoto = ({ photo, onBackgroundClick, children }: ZoomablePhotoProps) => {
  const stage = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const view = useRef({ zoom: 1, x: 0, y: 0 });
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const dragged = useRef(false);

  // Zooms around a point on the screen, so the spot under the mouse or between the fingers stays where it is.
  const change = (factor: number, pointX: number, pointY: number, moveX = 0, moveY = 0) => {
    if (!stage.current || !image.current) return;
    const box = stage.current.getBoundingClientRect();
    const old = view.current;
    const zoom = Math.min(MAX_ZOOM, Math.max(1, old.zoom * factor));
    const fromCentre = { x: pointX - box.left - box.width / 2, y: pointY - box.top - box.height / 2 };
    const place = (centre: number, position: number, move: number, photoSize: number, space: number) => {
      const limit = Math.max(0, (photoSize * zoom - space) / 2);
      const wanted = centre - (centre - position) * (zoom / old.zoom) + move;
      return Math.min(limit, Math.max(-limit, wanted));
    };
    const x = place(fromCentre.x, old.x, moveX, image.current.offsetWidth, box.width);
    const y = place(fromCentre.y, old.y, moveY, image.current.offsetHeight, box.height);
    view.current = { zoom, x, y };
    image.current.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
    stage.current.style.cursor = zoom > 1 ? 'grab' : '';
  };

  // Every photo starts at its normal size.
  useEffect(() => {
    view.current = { zoom: 1, x: 0, y: 0 };
    if (stage.current) stage.current.style.cursor = '';
  }, [photo.src]);

  // React can't stop the page from reacting to the wheel, so this listener is added by hand.
  useEffect(() => {
    const element = stage.current;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const pixels = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 33 : e.deltaY;
      // Browsers report a two-finger pinch on a touchpad as small wheel steps with Ctrl.
      change(Math.exp(-pixels * (e.ctrlKey ? 0.01 : 0.002)), e.clientX, e.clientY);
    };
    element?.addEventListener('wheel', onWheel, { passive: false });
    return () => element?.removeEventListener('wheel', onWheel);
  }, []);

  const onPointerDown = (e: PointerEvent) => {
    if (fingers.current.size === 0) dragged.current = false;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (e.target === image.current) image.current.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    const before = fingers.current.get(e.pointerId);
    if (!before) return;
    const now = { x: e.clientX, y: e.clientY };
    const other = [...fingers.current].find(([id]) => id !== e.pointerId)?.[1];
    fingers.current.set(e.pointerId, now);
    if (Math.hypot(now.x - before.x, now.y - before.y) > 2) dragged.current = true;

    if (!other) return change(1, now.x, now.y, now.x - before.x, now.y - before.y);
    const distance = (a: { x: number; y: number }) => Math.max(1, Math.hypot(a.x - other.x, a.y - other.y));
    change(
      distance(now) / distance(before),
      (before.x + other.x) / 2,
      (before.y + other.y) / 2,
      (now.x - before.x) / 2,
      (now.y - before.y) / 2,
    );
  };

  const onPointerEnd = (e: PointerEvent) => fingers.current.delete(e.pointerId);

  const onClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget && !dragged.current) onBackgroundClick();
  };

  return (
    <div
      ref={stage}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onPointerLeave={onPointerEnd}
      onClick={onClick}
      className="relative w-full h-full flex items-center justify-center overflow-hidden touch-none [container-type:size]"
    >
      <img
        key={photo.src}
        ref={image}
        src={assetUrl(photo.src)}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        draggable={false}
        className="h-auto max-w-full max-h-full object-contain"
        style={{ width: `min(100cqw, 100cqh * ${photo.width / photo.height}, ${photo.width}px)` }}
      />
      {children}
    </div>
  );
};

export default ZoomablePhoto;
