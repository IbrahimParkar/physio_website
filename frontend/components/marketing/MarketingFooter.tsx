import { Mail, MapPin, Phone } from "lucide-react";

export default function MarketingFooter() {
  return (
    <footer id="contact" className="site-footer site-footer-slim">
      <div className="footer-brand">
        <img className="logo-horizontal footer-logo" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/brand/logo-horizontal.png`} alt="DrTAPhysio" />
        <p>B.P.T., M.P.T. Sports Physiotherapy</p>
      </div>
      <nav className="footer-links" aria-label="Footer">
        <a href="#specializations">Services</a>
        <a href="/patient-login">Patient Portal</a>
        <a href="/provider">Provider Portal</a>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
      </nav>
      <div className="footer-contact">
        <p><MapPin size={15} /> Fort, Mumbai</p>
        <a href="tel:+919820012345"><Phone size={15} /> +91 98200 12345</a>
        <a href="mailto:contact@drtalphaparkar.com"><Mail size={15} /> contact@drtalphaparkar.com</a>
      </div>
    </footer>
  );
}
