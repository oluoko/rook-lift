"use client";

import { useState, useEffect, useCallback } from "react";
import { StarRating } from "@/components/star-rating";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Testimonial } from "@/lib/prisma/client";

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialsCarousel({
  testimonials,
}: TestimonialsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const count = testimonials.length;

  const nextTestimonial = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prevTestimonial = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goToTestimonial = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered || count <= 1) return;

    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [isPlaying, isHovered, nextTestimonial, count]);

  useEffect(() => {
    if (count === 0) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        prevTestimonial();
      } else if (event.key === "ArrowRight") {
        nextTestimonial();
      } else if (event.key === " ") {
        event.preventDefault();
        togglePlayPause();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [count, prevTestimonial, nextTestimonial, togglePlayPause]);

  if (count === 0) return null;

  const activeTestimonial = testimonials[activeIndex];

  const renderAvatar = (testimonial: Testimonial) => {
    return testimonial.authorImage ? (
      <img
        src={testimonial.authorImage}
        alt={testimonial.authorName || "Author"}
        className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full object-cover transition-all duration-300"
      />
    ) : (
      <div className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-muted rounded-full flex items-center justify-center transition-all duration-300">
        <div className="w-8 h-8 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-foreground rounded-sm flex items-center justify-center">
          <span className="text-background text-sm md:text-lg lg:text-xl font-bold">
            {testimonial.authorName?.charAt(0) || "T"}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-foreground">
            What Our Customers Say
          </h2>
          <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        {/* Carousel Controls */}
        <div className="flex justify-center items-center gap-3 md:gap-4 mb-6 md:mb-8">
          <Button
            variant="outline"
            size="sm"
            onClick={prevTestimonial}
            className="h-8 w-8 md:h-10 md:w-10 rounded-full p-0"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-3 w-3 md:h-4 md:w-4" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={togglePlayPause}
            className="h-8 w-8 md:h-10 md:w-10 rounded-full p-0"
            aria-label={isPlaying ? "Pause autoplay" : "Resume autoplay"}
          >
            {isPlaying ? (
              <Pause className="h-3 w-3 md:h-4 md:w-4" />
            ) : (
              <Play className="h-3 w-3 md:h-4 md:w-4" />
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={nextTestimonial}
            className="h-8 w-8 md:h-10 md:w-10 rounded-full p-0"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
          </Button>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-1.5 md:gap-2 mb-8 md:mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`h-1.5 md:h-2 transition-all duration-300 rounded-full ${
                index === activeIndex
                  ? "w-6 md:w-8 bg-primary"
                  : "w-1.5 md:w-2 bg-muted hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Main Testimonial Card */}
        <div
          className="max-w-4xl xl:max-w-6xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Card className="border-none bg-gradient-to-br from-primary/5 to-secondary/5 transition-all duration-500">
            <CardContent className="p-2 md:p-4">
              <div className="flex flex-col items-center text-center gap-6 md:gap-8">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  {renderAvatar(activeTestimonial)}
                </div>

                {/* Content */}
                <div className="w-full max-w-3xl">
                  {/* Star Rating */}
                  <div className="flex justify-center mb-4 md:mb-6">
                    <StarRating rating={activeTestimonial.rating ?? 5} />
                  </div>

                  {/* Quote */}
                  <blockquote className="text-base md:text-lg lg:text-xl text-foreground font-medium mb-6 md:mb-8 leading-relaxed transition-all duration-300">
                    "{activeTestimonial.content}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="space-y-1">
                    <div className="font-semibold text-lg md:text-xl text-foreground transition-all duration-300">
                      {activeTestimonial.authorName}
                    </div>
                    <div className="text-sm md:text-base text-muted-foreground transition-all duration-300">
                      {activeTestimonial.authorTitle}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Info for Mobile */}
          <div className="flex justify-center items-center gap-4 mt-6 md:mt-8">
            <span className="text-xs md:text-sm text-muted-foreground">
              {activeIndex + 1} of {testimonials.length}
            </span>
          </div>
        </div>

        {/* Additional Testimonials Grid - Hidden on smaller screens, shown as preview on larger */}
        {testimonials.length > 1 && (
          <div className="hidden xl:block mt-12 lg:mt-16 max-w-6xl mx-auto">
            <div className="grid grid-cols-3 gap-6">
              {testimonials
                .filter((_, index) => index !== activeIndex)
                .slice(0, 3)
                .map((testimonial) => {
                  const actualIndex = testimonials.findIndex(
                    (t) => t.id === testimonial.id,
                  );
                  return (
                    <Card
                      key={testimonial.id}
                      className="border-none bg-gradient-to-br from-primary/5 to-secondary/5 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg opacity-70 hover:opacity-100"
                      onClick={() => goToTestimonial(actualIndex)}
                    >
                      <CardContent className="p-6">
                        <div className="flex mb-4">
                          <StarRating rating={testimonial.rating ?? 5} />
                        </div>
                        <p className="text-muted-foreground mb-4 italic text-sm line-clamp-3">
                          "{testimonial.content}"
                        </p>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                            {testimonial.authorImage ? (
                              <img
                                src={testimonial.authorImage}
                                alt={testimonial.authorName || "Author"}
                                className="w-full h-full rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-8 h-8 bg-foreground rounded-sm flex items-center justify-center">
                                <span className="text-background text-sm font-bold">
                                  {testimonial.authorName?.charAt(0) || "T"}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-sm text-foreground truncate">
                              {testimonial.authorName}
                            </div>
                            <div className="text-xs text-muted-foreground truncate">
                              {testimonial.authorTitle}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
