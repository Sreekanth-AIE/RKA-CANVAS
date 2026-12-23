import { useEffect, useRef, useState } from 'react';
import Logo from '@/components/Logo';

const GLIDE: KeyframeAnimationOptions = { duration: 600, easing: 'cubic-bezier(0.6, 0, 0.2, 1)', fill: 'forwards' };

/**
 * Plays each time the website is loaded, not when moving between its pages: the logo writes itself in the
 * middle of the screen, then glides to its place in the header while the page appears. A click skips it.
 * Visitors who asked their device for less motion don't get it.
 */
const LogoIntro = () => {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const cover = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const big = cover.current?.querySelector('svg');
    const small = [...document.querySelectorAll<SVGElement>('header a svg')].find(logo => logo.getBoundingClientRect().width > 0);
    if (!playing || !cover.current || !big || !small) return;
    const background = cover.current.firstElementChild!;
    let stopped = false;

    const play = async () => {
      await Promise.all(big.getAnimations({ subtree: true }).map(stroke => stroke.finished));
      if (stopped) return;
      small.style.visibility = 'hidden';
      const from = big.getBoundingClientRect();
      const to = small.getBoundingClientRect();
      background.animate({ opacity: [1, 0] }, GLIDE);
      await big.animate(
        { transform: ['none', `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(${to.width / from.width})`] },
        GLIDE,
      ).finished;
    };
    play()
      .catch(() => undefined) // whatever happens, the page must appear
      .then(() => !stopped && setPlaying(false));

    return () => {
      stopped = true;
      small.style.visibility = '';
    };
  }, [playing]);

  if (!playing) return null;

  return (
    <div ref={cover} aria-hidden="true" onClick={() => setPlaying(false)} className="fixed inset-0 z-[100] flex items-center justify-center text-arch-dark">
      <div className="absolute inset-0 bg-arch-background" />
      <Logo height={window.innerWidth < 768 ? 60 : 100} writing className="relative origin-top-left" />
    </div>
  );
};

export default LogoIntro;
