import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import type { Slide } from "@shared/schema";

interface SlideshowProps {
  slides: Slide[];
  currentSlide: number;
  onSlideChange: (index: number) => void;
}

export function Slideshow({ slides, currentSlide, onSlideChange }: SlideshowProps) {
  const slide = slides[currentSlide];

  const nextSlide = () => {
    onSlideChange((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    onSlideChange((currentSlide - 1 + slides.length) % slides.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="relative w-full h-screen flex items-center justify-center px-4 md:px-8 lg:px-16">
      {/* Main Content Container */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
        
        {/* Photo Section - 60% on desktop */}
        <div className="lg:col-span-3 relative">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-2xl)' }}>
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide}
                src={slide.imageUrl}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                data-testid={`img-slide-${slide.id}`}
              />
            </AnimatePresence>
            
            {/* Navigation Arrows */}
            <div className="absolute inset-0 flex items-center justify-between p-4 md:p-6">
              <Button
                size="icon"
                variant="ghost"
                onClick={prevSlide}
                className="bg-background/80 backdrop-blur-lg hover:bg-background/90 transition-all"
                data-testid="button-prev-slide"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={nextSlide}
                className="bg-background/80 backdrop-blur-lg hover:bg-background/90 transition-all"
                data-testid="button-next-slide"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>

            {/* Slide Caption */}
            {slide.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-sm text-white/90 tracking-wide uppercase font-sans" data-testid={`text-caption-${slide.id}`}>
                  {slide.caption}
                </p>
              </div>
            )}
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => onSlideChange(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'w-8 bg-primary' 
                    : 'w-2 bg-border hover:bg-muted-foreground/30'
                }`}
                data-testid={`button-indicator-${index}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Paragraph Section - 40% on desktop */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
              className="bg-card rounded-2xl p-8 md:p-12"
              style={{ boxShadow: 'var(--shadow-xl)' }}
              data-testid={`card-content-${slide.id}`}
            >
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6 leading-tight" data-testid={`text-title-${slide.id}`}>
                {slide.title}
              </h1>
              <p className="font-sans text-base md:text-lg leading-relaxed text-foreground/90" data-testid={`text-paragraph-${slide.id}`}>
                {slide.paragraph}
              </p>
              
              {/* Slide Counter */}
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground font-sans" data-testid="text-slide-counter">
                  {currentSlide + 1} / {slides.length}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
