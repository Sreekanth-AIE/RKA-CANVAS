
import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

// Define types for our carousel items
interface CarouselItem {
  id: number;
  image: string;
  title: string;
  description: string;
}

// Sample carousel data
const carouselItems: CarouselItem[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2000&auto=format&fit=crop",
    title: "Riverside Residence",
    description: "Modern family home with panoramic river views",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=2000&auto=format&fit=crop",
    title: "Urban Office Tower",
    description: "Sustainable glass office complex in the city center",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1497604401993-f2e922e5cb0a?q=80&w=2000&auto=format&fit=crop",
    title: "Glass & Stone Apartments",
    description: "Luxury living spaces combining traditional and modern materials",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?q=80&w=2000&auto=format&fit=crop",
    title: "Cultural Center",
    description: "Award-winning public space celebrating local heritage",
  },
];

const HomeCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const isMobile = useIsMobile();
  
  const slideDuration = 5000; // 5 seconds per slide

  // Function to go to the next slide
  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
    );
  }, []);

  // Function to go to the previous slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? carouselItems.length - 1 : prevIndex - 1
    );
  };

  // Function to handle manual slide navigation
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false); // Stop auto-playing when user interacts
    
    // Resume auto-playing after 10 seconds of inactivity
    const timer = setTimeout(() => {
      setIsAutoPlaying(true);
    }, 10000);
    
    return () => clearTimeout(timer);
  };

  // Touch event handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsAutoPlaying(false);
    setIsDragging(true);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      setTouchEnd(e.targetTouches[0].clientX);
    }
  };
  
  const handleTouchEnd = () => {
    setIsDragging(false);
    if (!touchEnd) {
      setTouchEnd(touchStart);
      return;
    }
    
    // Determine if a swipe occurred (more than 50px)
    if (touchStart - touchEnd > 50) {
      nextSlide(); // Swipe left
    } else if (touchEnd - touchStart > 50) {
      prevSlide(); // Swipe right
    }
    
    // Reset touch values
    setTouchStart(0);
    setTouchEnd(0);
    
    // Resume auto-playing after 10 seconds
    const timer = setTimeout(() => {
      setIsAutoPlaying(true);
    }, 10000);
    
    return () => clearTimeout(timer);
  };

  // Mouse event handlers for desktop drag
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setTouchStart(e.clientX);
    setIsAutoPlaying(false);
    setIsDragging(true);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };
  
  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setTouchEnd(e.clientX);
    }
  };
  
  const handleMouseUp = () => {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
    handleTouchEnd();
  };
  
  // Set up auto-playing effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isAutoPlaying) {
      interval = setInterval(nextSlide, slideDuration);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoPlaying, nextSlide]);

  return (
    <div className="relative w-full h-[50vh] md:h-[80vh] overflow-hidden">
      {/* Carousel Items */}
      {carouselItems.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.4)), url(${item.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
        >
          <div className="absolute inset-0 flex items-end md:items-center justify-start p-8 md:p-16">
            <div className="max-w-lg text-white">
              <h2 className="text-2xl md:text-4xl font-light mb-2 md:mb-4">{item.title}</h2>
              <p className="text-sm md:text-base opacity-80">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="text-white" size={isMobile ? 20 : 24} />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="text-white" size={isMobile ? 20 : 24} />
      </button>
      
      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`carousel-indicator w-16 md:w-20 rounded-none ${
              currentIndex === index ? 'opacity-100' : 'opacity-50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {currentIndex === index && (
              <div 
                className="carousel-indicator-progress"
                style={{ 
                  '--slide-duration': isAutoPlaying ? `${slideDuration}ms` : '0ms',
                  animationPlayState: isAutoPlaying ? 'running' : 'paused' 
                } as React.CSSProperties}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomeCarousel;
