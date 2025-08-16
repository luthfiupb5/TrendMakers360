import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LogoImage from "../../assets/logo_white.png"

const Footer = () => {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (honeypot) return; // Bot detected
    
    // TODO: Implement newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <footer className="bg-brand-text text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-8">
              <img 
                src={LogoImage}
                alt="Trend Makers Logo" 
                className="w-auto h-230 mr-4"
              />
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                We help colleges dominate the digital space across Tamil Nadu, Kerala, and Andhra Pradesh with creative strategies that drive real enrollment results.
              </p>
              <div className="space-y-2 text-sm text-gray-300">
                <p><strong>Address:</strong> Park rd, irinjalakkuda, Thrissur, Kerala</p>
                <p><strong>Email:</strong> hello@trendmakers360.in</p>
                <p><strong>Phone:</strong> +91-8778901627</p>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link to="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            {/* Services & Newsletter */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Services</h4>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li><Link to="/services/social-media-management" className="hover:text-white transition-colors">Digital Growth Solutions</Link></li>
                <li><Link to="/services/creative-design" className="hover:text-white transition-colors">Creative Design Studio</Link></li>
                <li><Link to="/services/seo-for-colleges" className="hover:text-white transition-colors">Skill Development Hub</Link></li>
                <li><Link to="/services/performance-marketing" className="hover:text-white transition-colors">Competitive Edge Programs</Link></li>
                <li><Link to="/services/branding-strategy" className="hover:text-white transition-colors">Event Excellence</Link></li>
              </ul>
              
              {/* Newsletter Signup */}
              <div>
                <h5 className="font-semibold mb-3">Stay Updated</h5>
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-brand-cyan focus:border-transparent transition-colors"
                  />
                  {/* Honeypot field */}
                  <input 
                    type="text" 
                    name="bot-field" 
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden" 
                    tabIndex="-1" 
                  />
                  <button 
                    type="submit" 
                    className="w-full px-4 py-2 bg-brand-gradient text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex space-x-6 mb-4 md:mb-0">
                <a 
                  href="https://www.instagram.com/trendmakers.360/" 
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-brand-gradient transition-all duration-300" 
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.linkedin.com/in/trendmakers360" 
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-brand-gradient transition-all duration-300" 
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a 
                  href="https://in.pinterest.com/trendmakers360/" 
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-brand-gradient transition-all duration-300" 
                  aria-label="Pinterest"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg 
                  className="w-5 h-5" 
                  fill="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                  >
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 4.991 3.055 9.265 7.387 11.033-.102-.935-.194-2.368.04-3.39.212-.918 1.367-5.847 1.367-5.847s-.349-.7-.349-1.732c0-1.622.94-2.835 2.11-2.835 1 0 1.482.75 1.482 1.648 0 1.004-.639 2.505-.969 3.899-.275 1.165.582 2.115 1.727 2.115 2.073 0 3.667-2.185 3.667-5.338 0-2.786-2.004-4.732-4.862-4.732-3.312 0-5.254 2.483-5.254 5.053 0 1 .385 2.074.87 2.658a.35.35 0 0 1 .08.335c-.087.369-.285 1.165-.324 1.326-.05.212-.163.257-.376.155-1.393-.652-2.264-2.695-2.264-4.34 0-3.532 2.565-6.774 7.393-6.774 3.879 0 6.89 2.767 6.89 6.466 0 3.856-2.434 6.97-5.812 6.97-1.135 0-2.203-.59-2.57-1.286l-.7 2.672c-.253.977-.942 2.202-1.404 2.947C9.908 23.807 10.94 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                  </svg>
                </a>
                <a 
                  href="https://wa.me/+918778901627" 
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-brand-gradient transition-all duration-300" 
                  aria-label="WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.463 3.488"/>
                  </svg>
                </a>
              </div>
              
              <div className="text-center md:text-right">
                <p className="text-gray-400 text-sm">
                  © 2024 TREND MAKERS 360. All rights reserved.
                </p>
                <div className="flex flex-wrap justify-center md:justify-end space-x-4 mt-2 text-sm">
                  <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
                  <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
                </div>
                <p className="text-gray-400 text-sm mt-2">Made with ❤️ in India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
