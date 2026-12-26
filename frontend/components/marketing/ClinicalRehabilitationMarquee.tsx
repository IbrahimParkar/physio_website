"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SpecialtyFlipCard from "@/components/marketing/SpecialtyFlipCard";
import type { SpecializationCard } from "@/data/marketing/specializations";

type ClinicalRehabilitationMarqueeProps = {
  cards: readonly SpecializationCard[];
  label: string;
};

const STEP = 2;
const SPEED = 0.55;

export default function ClinicalRehabilitationMarquee({ cards, label }: ClinicalRehabilitationMarqueeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const flippedRef = useRef<string | null>(null);
  const resumeTimer = useRef<number>(0);
  const [paused, setPaused] = useState(false);
  const [flippedTitle, setFlippedTitle] = useState<string | null>(null);
  const [cardWidth, setCardWidth] = useState(280);
  const gap = 16;
  const stepDistance = cardWidth + gap;

  useEffect(() => {
    flippedRef.current = flippedTitle;
    pausedRef.current = paused || Boolean(flippedTitle);
  }, [paused, flippedTitle]);

  useEffect(() => {
    const updateCardWidth = () => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const width = viewport.clientWidth;
      if (width < 640) setCardWidth(Math.min(width * 0.78, 300));
      else if (width < 1024) setCardWidth(Math.min(width * 0.42, 300));
      else setCardWidth(Math.min(Math.max(width * 0.23, 248), 312));
    };

    updateCardWidth();
    window.addEventListener("resize", updateCardWidth);
    return () => window.removeEventListener("resize", updateCardWidth);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const sequence = sequenceRef.current;
    if (!viewport || !sequence) return;

    let frame = 0;
    const tick = () => {
      const loopWidth = sequence.scrollWidth + gap;
      if (loopWidth > 0 && !pausedRef.current) {
        offsetRef.current += SPEED;
        if (offsetRef.current >= loopWidth) offsetRef.current -= loopWidth;
        viewport.scrollLeft = offsetRef.current;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [gap, cards.length, cardWidth]);

  const scheduleResume = () => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      if (!flippedRef.current) setPaused(false);
    }, 2200);
  };

  const moveBy = (direction: number) => {
    const sequence = sequenceRef.current;
    const viewport = viewportRef.current;
    if (!sequence || !viewport) return;
    const loopWidth = sequence.scrollWidth + gap;
    setFlippedTitle(null);
    setPaused(true);
    offsetRef.current += direction * STEP * stepDistance;
    if (loopWidth > 0) {
      offsetRef.current = ((offsetRef.current % loopWidth) + loopWidth) % loopWidth;
    }
    viewport.scrollTo({ left: offsetRef.current, behavior: "smooth" });
    scheduleResume();
  };

  const handleFlip = (title: string) => {
    setPaused(true);
    setFlippedTitle((current) => {
      const next = current === title ? null : title;
      if (!next) scheduleResume();
      return next;
    });
  };

  const renderSet = (isClone: boolean) => (
    <div className="clinical-carousel-set" aria-hidden={isClone || undefined} ref={isClone ? undefined : sequenceRef}>
      {cards.map(([title, image, description], index) => (
        <div
          className="clinical-carousel-slide"
          key={`${isClone ? "clone-" : ""}${title}`}
          style={{ width: cardWidth, flexBasis: cardWidth }}
          inert={isClone || undefined}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            if (!flippedRef.current) setPaused(false);
          }}
        >
          <SpecialtyFlipCard
            title={title}
            image={image}
            description={description}
            index={index}
            flipped={!isClone && flippedTitle === title}
            onFlip={() => handleFlip(title)}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className={`clinical-carousel${paused || flippedTitle ? " is-paused" : ""}`}>
      <div className="clinical-carousel-toolbar">
        <p>{paused || flippedTitle ? "Paused" : "Moving automatically"}</p>
        <div className="clinical-carousel-nav">
          <button type="button" aria-label={`Show previous ${label} cards`} onClick={() => moveBy(-1)}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label={`Show next ${label} cards`} onClick={() => moveBy(1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <div className="clinical-carousel-viewport" ref={viewportRef}>
        <div className="clinical-carousel-track" style={{ gap }}>
          {renderSet(false)}
          {renderSet(true)}
        </div>
      </div>
    </div>
  );
}
