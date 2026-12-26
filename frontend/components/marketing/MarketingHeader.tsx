"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["About", "#about"],
  ["Specializations", "#specializations"],
  ["Tele-Rehab", "#tele-rehab"],
  ["Case Studies", "#case-studies"],
  ["Contact", "#contact"],
] as const;

export default function MarketingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header glass${open ? " is-menu-open" : ""}`}>
      <a className="brand" href="#home" aria-label="DrTAPhysio home">
        <img className="logo-horizontal" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/brand/logo-horizontal.png`} alt="Dr. Talha Parkar Physiotherapy and Rehabilitation" />
        <img className="logo-square" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/brand/logo-square.jpg`} alt="" aria-hidden="true" />
      </a>
      <div className="header-links">
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="button primary patient-cta" href="/patient-login"><span className="medical-plus" aria-hidden="true" /> <span className="patient-cta-label">I am a patient</span></a>
          <button className="mobile-nav-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="button primary" href="#request-assessment" onClick={() => setOpen(false)}>Request an Assessment</a>
      </nav>
    </header>
  );
}
