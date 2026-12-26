"use client";

import { ArrowRight } from "lucide-react";

type SpecialtyFlipCardProps = {
  title: string;
  image: string;
  description: string;
  index: number;
  flipped: boolean;
  onFlip: () => void;
};

export default function SpecialtyFlipCard({ title, image, description, index, flipped, onFlip }: SpecialtyFlipCardProps) {
  return (
    <article className={`specialty-flip-card${flipped ? " is-flipped" : ""}`}>
      <button
        className="specialty-flip-card-hit"
        type="button"
        aria-pressed={flipped}
        aria-label={flipped ? `Hide details for ${title}` : `Show details for ${title}`}
        onClick={onFlip}
      />
      <div className="specialty-flip-card-inner">
        <div className="specialty-flip-card-face specialty-flip-card-front">
          <img src={image} alt="" loading="lazy" />
          <div className="specialty-image-card-content">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <span className="specialty-flip-hint">Tap to explore</span>
          </div>
        </div>
        <div className="specialty-flip-card-face specialty-flip-card-back">
          <div className="specialty-flip-card-back-content">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <a href="#request-assessment" onClick={(event) => event.stopPropagation()}>
              Request an Assessment <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
