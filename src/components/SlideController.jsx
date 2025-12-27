import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SlideWrapper from './SlideWrapper';

// Slides
import Splash from './slides/Splash';
import ScaleImpact from './slides/ScaleImpact';
import GrowthGeography from './slides/GrowthGeography';
import ProductsChoices from './slides/ProductsChoices';
import SpeedPerformance from './slides/SpeedPerformance';
import TimeActivity from './slides/TimeActivity';
import CommunityHeroes from './slides/CommunityHeroes';
import PartnersEcosystem from './slides/PartnersEcosystem';
import FunSearch from './slides/FunSearch';
import Outro from './slides/Outro';

const SLIDES = [
  { id: 'splash', component: Splash },
  { id: 'scale', component: ScaleImpact },
  { id: 'growth', component: GrowthGeography },
  { id: 'products', component: ProductsChoices, interactive: true },
  { id: 'speed', component: SpeedPerformance },
  { id: 'time', component: TimeActivity },
  { id: 'community', component: CommunityHeroes },
  { id: 'partners', component: PartnersEcosystem },
  { id: 'fun', component: FunSearch, interactive: true },
  { id: 'outro', component: Outro },
];

export default function SlideController() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentIndex < SLIDES.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setProgress(0);
    }
  }, [currentIndex]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setProgress(0);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + 1; // Adjust speed based on duration
      });
    }, 100); // 10s per slide approx

    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const handleStart = () => {
    setIsAutoPlaying(true);
    nextSlide();
  };

  const pauseAutoPlay = () => {
    setIsAutoPlaying(false);
    setProgress(0);
  };

  // Bounds checking to prevent crashes
  const currentSlide = SLIDES[currentIndex];
  if (!currentSlide) {
    console.error(`Invalid slide index: ${currentIndex}`);
    return null;
  }

  const ActiveSlide = currentSlide.component;

  return (
    <div className="relative h-full w-full bg-transparent overflow-hidden flex flex-col">
      {/* Progress Bars */}
      {currentIndex > 0 && (
        <div className="absolute top-4 left-0 right-0 z-50 px-2 flex gap-1">
          {SLIDES.slice(1).map((_, idx) => (
            <div key={idx} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{
                  width: (idx + 1 < currentIndex) ? '100%' : (idx + 1 === currentIndex) ? `${progress}%` : '0%'
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Navigation Areas - Disabled for interactive slides */}
      {currentIndex > 0 && !currentSlide.interactive && (
        <>
          <div
            className="absolute left-0 top-0 bottom-0 w-1/4 z-40"
            onClick={prevSlide}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-1/4 z-40"
            onClick={nextSlide}
          />
        </>
      )}

      <AnimatePresence mode="wait">
        <SlideWrapper key={SLIDES[currentIndex].id}>
          <ActiveSlide
            onStart={handleStart}
            isActive={true}
            next={nextSlide}
            pauseAutoPlay={pauseAutoPlay}
          />
        </SlideWrapper>
      </AnimatePresence>
    </div>
  );
}
