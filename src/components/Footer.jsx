import React from 'react'
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-luxury-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl mb-4">LUXEFIT</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Elevating fitness and wellness through AI-powered personalization and luxury experience.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-medium mb-4 uppercase text-sm tracking-wider">Programs</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Elite Strength</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Premium Nutrition</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Wellness Mastery</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Body Transformation</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium mb-4 uppercase text-sm tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Our Coaches</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-medium mb-4 uppercase text-sm tracking-wider">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="hover:text-luxury-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-luxury-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-luxury-gold transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-luxury-gold transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              Subscribe to our newsletter for exclusive content
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2024 LuxeFit. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-luxury-gold transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
