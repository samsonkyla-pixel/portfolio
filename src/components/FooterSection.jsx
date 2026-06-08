import './FooterSection.css';

export default function FooterSection() {
  return (
    <footer className="portfolio-footer animate-in delay-4" id="contact">
      <div className="footer-content">
        <h3 className="footer-cta serif-heading">Let's collaborate and make something extraordinary.</h3>
        <p className="footer-contact-lead">
          Drop me a line at <a href="mailto:kyla.samson@email.com" className="footer-email-link">kyla.samson@email.com</a>
        </p>
        <div className="footer-social-links">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-item">LinkedIn</a>
          <span className="dot-divider">•</span>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-item">Instagram</a>
          <span className="dot-divider">•</span>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-item">Facebook</a>
        </div>
        <p className="copyright-text">
          &copy; {new Date().getFullYear()} Kyla Samson. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
