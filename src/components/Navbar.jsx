import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, X, Search, Heart, User } from 'lucide-react'

const Navbar = ({ onDashboardClick }) => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Search */}
          <div className="flex items-center space-x-3">
            <Search size={20} className="text-white" />
            <span className="hidden sm:inline text-sm text-white">Search</span>
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h1 className="font-sans text-2xl tracking-[0.2em] font-semibold text-white">GET LEARN</h1>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={onDashboardClick}
              className="text-sm text-white hover:text-luxury-gold transition-colors"
            >
              Dashboard
            </button>
            <Heart size={20} className="text-white hover:text-luxury-gold cursor-pointer transition-colors" />
            <button
              onClick={() => navigate('/signin')}
              className="text-white hover:text-luxury-gold cursor-pointer transition-colors"
              title="Sign In / Sign Up"
            >
              <User size={20} />
            </button>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="hidden lg:flex justify-center items-center space-x-8 pb-4 text-sm">
          <a href="#programs" className="text-white hover:text-luxury-gold transition-colors">View All</a>
          <a href="#workouts" className="text-white hover:text-luxury-gold transition-colors">Workouts</a>
          <a href="#nutrition" className="text-white hover:text-luxury-gold transition-colors">Nutrition</a>
          <a href="#wellness" className="text-white hover:text-luxury-gold transition-colors">Wellness</a>
          <a href="#coaching" className="text-white hover:text-luxury-gold transition-colors">Coaching</a>
          <a href="#community" className="text-white hover:text-luxury-gold transition-colors">Community</a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black/90 backdrop-blur-md border-t border-white/10 py-4">
          <div className="flex flex-col space-y-4 px-4">
            <a href="#programs" className="text-white hover:text-luxury-gold transition-colors">View All</a>
            <a href="#workouts" className="text-white hover:text-luxury-gold transition-colors">Workouts</a>
            <a href="#nutrition" className="text-white hover:text-luxury-gold transition-colors">Nutrition</a>
            <a href="#wellness" className="text-white hover:text-luxury-gold transition-colors">Wellness</a>
            <a href="#coaching" className="text-white hover:text-luxury-gold transition-colors">Coaching</a>
            <a href="#community" className="text-white hover:text-luxury-gold transition-colors">Community</a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
