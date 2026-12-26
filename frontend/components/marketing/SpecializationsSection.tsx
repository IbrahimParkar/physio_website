"use client";

import { useState } from "react";
import ClinicalRehabilitationMarquee from "@/components/marketing/ClinicalRehabilitationMarquee";
import SpecialtyFlipCard from "@/components/marketing/SpecialtyFlipCard";
import type { SpecializationCard } from "@/data/marketing/specializations";

type SpecializationGroup = readonly { title: string; cards: readonly SpecializationCard[] }[];

export default function SpecializationsSection({ groups }: { groups: SpecializationGroup }) {
  const [flippedTitle, setFlippedTitle] = useState<string | null>(null);

  return (
    <section id="specializations" className="section compact-section specialties-section">
      <div className="specialties-intro">
        <p className="eyebrow">SPECIALIZATIONS</p>
        <h2>Whatever brings you here, explore the specialized rehabilitation approaches designed around your condition, needs and recovery goals.</h2>
        <p>Rehabilitation pathways shaped around different clinical and functional needs.</p>
      </div>
      <div className="specialty-groups">
        {groups.map((group, groupIndex) => (
          <div className={`specialty-group specialty-group-${groupIndex + 1}`} key={group.title}>
            <div className="specialty-group-heading"><p>{group.title}</p><span>{String(groupIndex + 1).padStart(2, "0")}</span></div>
            {groupIndex <= 1 ? (
              <ClinicalRehabilitationMarquee cards={group.cards} label={group.title} />
            ) : (
              <div className="specialty-card-grid specialty-card-grid-flip">
                {group.cards.map(([title, image, description], index) => (
                  <SpecialtyFlipCard
                    key={title}
                    title={title}
                    image={image}
                    description={description}
                    index={index}
                    flipped={flippedTitle === title}
                    onFlip={() => setFlippedTitle((current) => (current === title ? null : title))}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
