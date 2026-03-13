import { motion } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { siteConfig } from "../config";



export default function Reviews() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 4000, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);
  return (
    <section id="reviews" className="py-24 bg-brand-dark text-white overflow-hidden">
      <div className="section-padding mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" className="text-brand-orange" />
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">Live from Google ({siteConfig.trustSignals.googleRating}/5)</span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-6 italic font-light">Trusted by over <span className="font-bold text-brand-orange not-italic">{siteConfig.trustSignals.reviewsCount}</span> Locals.</h2>
        </div>

        <div className="relative">
          <button
            onClick={scrollPrev}
            className="hidden mt-10 lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-14 h-14 bg-white text-brand-dark rounded-full items-center justify-center shadow-2xl hover:bg-brand-orange hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange"
            aria-label="Previous review"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={scrollNext}
            className="hidden mt-10 lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-14 h-14 bg-white text-brand-dark rounded-full items-center justify-center shadow-2xl hover:bg-brand-orange hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange"
            aria-label="Next review"
          >
            <ChevronRight size={28} />
          </button>

          <div
            ref={emblaRef}
            className="overflow-hidden w-full cursor-grab active:cursor-grabbing pb-8 px-4 -mx-4"
          >
            <div className="flex -ml-4 touch-pan-y items-center">
              {siteConfig.reviews.map((review, index) => {
                const isActive = index === selectedIndex;
                return (
                  <div
                    key={`${review.name}-${index}`}
                    className="flex-[0_0_90vw] md:flex-[0_0_40%] min-w-0 pl-4 py-8"
                  >
                    <div
                      className={`bg-[#1A1A1A] border border-white/10 p-10 rounded-[40px] relative transition-all duration-700 h-full flex flex-col ${isActive
                        ? "scale-100 opacity-100 shadow-[0_0_50px_rgba(242,125,38,0.1)] z-10"
                        : "scale-90 opacity-40 blur-[1px] -z-10 hover:opacity-60 cursor-pointer"
                        }`}
                      onClick={() => !isActive && emblaApi?.scrollTo(index)}
                    >
                      <Quote className={`absolute top-8 right-8 transition-colors ${isActive ? 'text-brand-orange/20' : 'text-white/5'}`} size={48} />

                      <div className="flex gap-1 mb-6">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={18} fill="currentColor" className="text-brand-orange" />
                        ))}
                      </div>

                      <p className="text-xl leading-relaxed mb-8 text-white/80 italic flex-grow">
                        "{review.text}"
                      </p>

                      <div>
                        <h4 className="font-bold text-lg">{review.name}</h4>
                        <span className="text-sm text-white/40 uppercase tracking-widest font-bold">{review.role}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap justify-center gap-12 md:gap-24 items-center opacity-90 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
          {(!siteConfig.trustSignals.platforms || siteConfig.trustSignals.platforms.includes("google")) && (
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-10 md:h-12 hover:scale-110 transition-transform cursor-pointer drop-shadow-lg" referrerPolicy="no-referrer" />
          )}
          {siteConfig.trustSignals.platforms?.includes("trustpilot") && (
            <img src="https://cdn.trustpilot.net/brand-assets/1.1.0/logo-white.svg" alt="Trustpilot" className="h-10 md:h-12 hover:scale-110 transition-transform cursor-pointer drop-shadow-lg" referrerPolicy="no-referrer" />
          )}
          {siteConfig.trustSignals.platforms?.includes("checkatrade") && (
            <div className="flex items-center gap-3 hover:scale-110 transition-transform cursor-pointer text-white">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-brand-dark font-black text-xl md:text-2xl">C</div>
              <span className="font-bold tracking-tight text-xl md:text-2xl">Checkatrade</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
