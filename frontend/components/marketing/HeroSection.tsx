import Image from "next/image";
import { CalendarCheck, ClipboardPlus } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="premium-hero">
      <div className="hero-editorial">
        <p className="eyebrow">Home-based recovery · Digital rehab · Active aging</p>
        <h1>Recovery begins where you’re most comfortable.</h1>
        <div className="hero-copy">
          <p className="hero-copy-lead">Your goals set the direction. Your active involvement turns the plan into progress.</p>
          <p className="hero-copy-support">Evidence-informed rehabilitation, structured in clear steps, delivered at home or online.</p>
        </div>
        <div className="hero-actions">
          <a className="button primary large" href="#request-assessment"><ClipboardPlus size={20} /> Request an Assessment</a>
          <a className="button secondary large" href="#book"><CalendarCheck size={20} /> Book a Consultation</a>
        </div>
        <div className="hero-stats" aria-label="Practice highlights">
          <div><strong>4+</strong><span>Years of clinical practice</span></div>
          <div><strong>7</strong><span>Rehab pathways</span></div>
          <div><strong>1:1</strong><span>Home and tele-rehab care</span></div>
        </div>
      </div>
      <div className="hero-composition">
        <Image
          src="/assets/photos/professional-photo.png"
          alt="Dr. Talha Parkar - physiotherapy and rehabilitation specialist"
          width={1254}
          height={1254}
          priority
          sizes="(max-width: 700px) 86vw, (max-width: 1024px) 420px, 520px"
        />
      </div>
    </section>
  );
}
