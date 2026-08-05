import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, X, Search, Heart, User } from 'lucide-react'

const Navbar = ({ onDashboardClick }) => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const searchableContent = [
    { title: 'View All Programs', path: '/view-all', category: 'Navigation' },
    { title: 'Workouts', path: '/workouts', category: 'Programs' },
    { title: 'Nutrition', path: '/nutrition', category: 'Programs' },
    { title: 'Wellness', path: '/wellness', category: 'Programs' },
    { title: 'Coaching', path: '/coaching', category: 'Programs' },
    { title: 'Pricing Plans', path: '/pricing', category: 'Services' },
    { title: 'Dashboard', path: '/dashboard', category: 'Account' },
    { title: 'Sign In', path: '/signin', category: 'Account' },
    { title: 'Sign Up', path: '/signup', category: 'Account' },
  ]

  const filteredResults = searchQuery.trim()
    ? searchableContent.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  const handleSearchItemClick = (path) => {
    navigate(path)
    setIsSearchOpen(false)
    setSearchQuery('')
  }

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
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center space-x-3 hover:text-luxury-gold transition-colors"
          >
            <Search size={20} className="text-white" />
            <span className="hidden sm:inline text-sm text-white">Search</span>
          </button>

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
          <a href="/view-all" className="text-white hover:text-luxury-gold transition-colors">View All</a>
          <a href="/workouts" className="text-white hover:text-luxury-gold transition-colors">Workouts</a>
          <a href="/nutrition" className="text-white hover:text-luxury-gold transition-colors">Nutrition</a>
          <a href="/wellness" className="text-white hover:text-luxury-gold transition-colors">Wellness</a>
          <a href="/coaching" className="text-white hover:text-luxury-gold transition-colors">Coaching</a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-black/90 backdrop-blur-md border-t border-white/10 py-4">
          <div className="flex flex-col space-y-4 px-4">
            <a href="/view-all" className="text-white hover:text-luxury-gold transition-colors">View All</a>
            <a href="/workouts" className="text-white hover:text-luxury-gold transition-colors">Workouts</a>
            <a href="/nutrition" className="text-white hover:text-luxury-gold transition-colors">Nutrition</a>
            <a href="/wellness" className="text-white hover:text-luxury-gold transition-colors">Wellness</a>
            <a href="/coaching" className="text-white hover:text-luxury-gold transition-colors">Coaching</a>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {isSearchOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-start justify-center pt-20 px-4"
          onClick={() => setIsSearchOpen(false)}
        >
          <div 
            className="bg-luxury-dark/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center space-x-4">
                <Search size={24} className="text-luxury-gold" />
                <input
                  type="text"
                  placeholder="Search programs, services, pages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="flex-1 bg-transparent text-white text-lg placeholder-white/40 focus:outline-none"
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Search Results */}
            <div className="max-h-96 overflow-y-auto">
              {searchQuery.trim() === '' ? (
                <div className="p-8 text-center text-white/60">
                  <p>Start typing to search...</p>
                </div>
              ) : filteredResults.length > 0 ? (
                <div className="p-4 space-y-2">
                  {filteredResults.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearchItemClick(item.path)}
                      className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-luxury-gold/50 transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium group-hover:text-luxury-gold transition-colors">
                            {item.title}
                          </p>
                          <p className="text-white/60 text-sm">{item.category}</p>
                        </div>
                        <Search size={16} className="text-white/40 group-hover:text-luxury-gold transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-white/60">
                  <p>No results found for "{searchQuery}"</p>
                  <p className="text-sm mt-2">Try searching for programs, services, or pages</p>
                </div>
              )}
            </div>

            {/* Quick Links */}
            {searchQuery.trim() === '' && (
              <div className="p-6 border-t border-white/10">
                <p className="text-white/60 text-sm mb-3">Quick Links</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleSearchItemClick('/workouts')}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm hover:text-luxury-gold transition-all"
                  >
                    Workouts
                  </button>
                  <button
                    onClick={() => handleSearchItemClick('/nutrition')}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm hover:text-luxury-gold transition-all"
                  >
                    Nutrition
                  </button>
                  <button
                    onClick={() => handleSearchItemClick('/wellness')}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm hover:text-luxury-gold transition-all"
                  >
                    Wellness
                  </button>
                  <button
                    onClick={() => handleSearchItemClick('/pricing')}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm hover:text-luxury-gold transition-all"
                  >
                    Pricing
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
