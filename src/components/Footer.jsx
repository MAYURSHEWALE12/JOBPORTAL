import React from 'react'
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">JobHub</h3>
          <p className="footer-desc">
            Find your dream job and grow your career with JobHub - the leading job portal.
          </p>
          <div className="social-links">
            <a href="#/" className="social-icon"><Facebook size={20} /></a>
            <a href="#/" className="social-icon"><Twitter size={20} /></a>
            <a href="#/" className="social-icon"><Linkedin size={20} /></a>
            <a href="#/" className="social-icon"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#/">Home</a></li>
            <li><a href="#/">Browse Jobs</a></li>
            <li><a href="#/">For Employers</a></li>
            <li><a href="#/">Blog</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Careers</h4>
          <ul className="footer-links">
            <li><a href="#/">Jobs at JobHub</a></li>
            <li><a href="#/">Internships</a></li>
            <li><a href="#/">Campus Recruitment</a></li>
            <li><a href="#/">Culture & Values</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Contact Info</h4>
          <div className="contact-item">
            <Mail size={18} />
            <span>info@jobhub.com</span>
          </div>
          <div className="contact-item">
            <Phone size={18} />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="contact-item">
            <MapPin size={18} />
            <span>123 Tech Street, Silicon Valley, CA 94025</span>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Legal</h4>
          <ul className="footer-links">
            <li><a href="#/">Privacy Policy</a></li>
            <li><a href="#/">Terms of Service</a></li>
            <li><a href="#/">Cookie Policy</a></li>
            <li><a href="#/">Disclaimer</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <hr className="footer-divider" />
        <p className="footer-copyright">
          &copy; 2026 JobHub. All rights reserved. | Designed with ❤️ by Your Team
        </p>
      </div>
    </footer>
  )
}

export default Footer
