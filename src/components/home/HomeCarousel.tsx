import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { home } from 'virtual:content';
import ResponsiveImage from '@/components/ResponsiveImage';

const HomeCarousel = () => {
  const { slides } = home;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>();

  const slideDuration = 6000; // 6 seconds per slide

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const pause = () => {
    clearTimeout(resumeTimer.current);
    setIsAutoPlaying(false);
  };

  // After the visitor takes over, the slideshow waits 10 seconds before moving on by itself.
  const pauseThenResume = () => {
    pause();
    resumeTimer.current = setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    pause();
    setIsDragging(true);
  };
  
  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging) {
      setTouchEnd(e.targetTouches[0].clientX);
    }
  };
  
  const handleTouchEnd = () => {
    setIsDragging(false);
    pauseThenResume();
    if (!touchEnd) return;
    if (touchStart - touchEnd > 50) nextSlide();
    else if (touchEnd - touchStart > 50) prevSlide();
    setTouchStart(0);
    setTouchEnd(0);
  };

  useEffect(() => {
    if (!isAutoPlaying || slides.length < 2) return;
    const interval = setInterval(nextSlide, slideDuration);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide, slides.length]);

  return (
    <div
      className="relative w-full h-[65vh] md:h-[80vh] overflow-hidden bg-black select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((slide, index) => {
        const isActive = currentIndex === index;
        return (
          <div
            key={slide.projectId}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <ResponsiveImage
                src={slide.photo}
                sizes="100vw"
                alt={slide.headline}
                priority={index === 0}
                className="w-full h-full object-cover brightness-[0.82]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
            </div>

            {/* Slide Content */}
            <div className="absolute inset-0 flex items-end justify-start p-8 md:p-16 pb-16 md:pb-20">
              <div className="max-w-2xl text-white">
                <span className="text-[11px] md:text-xs uppercase tracking-widest text-white/70 block mb-2 font-mono">
                  Featured Architecture
                </span>
                <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-3 text-white">
                  {slide.headline}
                </h2>
                <p className="text-sm md:text-base text-white/80 font-light mb-6 max-w-xl">
                  {slide.tagline}
                </p>
                <Link
                  to={`/projects/${slide.projectId}`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white border-b border-white/60 pb-1 hover:border-white transition-colors"
                >
                  Explore Project <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Controls */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => {
              prevSlide();
              pauseThenResume();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-black/40 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            onClick={() => {
              nextSlide();
              pauseThenResume();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-black/40 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  pauseThenResume();
                }}
                className={`h-0.5 transition-all duration-300 ${
                  currentIndex === index ? 'w-10 md:w-14 bg-white' : 'w-4 md:w-6 bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HomeCarousel;
