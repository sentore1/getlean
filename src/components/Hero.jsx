import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()

  return (
    <section className="pt-20 relative overflow-hidden min-h-screen">
      {/* YouTube Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <iframe
          className="absolute w-full h-full pointer-events-none"
          style={{
            width: '100vw',
            height: '177.78vw', // 9:16 aspect ratio for shorts
            minHeight: '100vh',
            minWidth: '56.25vh', // 9:16 aspect ratio
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          src="https://www.youtube.com/embed/AUZyoNqKuGw?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=AUZyoNqKuGw"
          title="Fitness background video"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 className="font-sans text-5xl sm:text-6xl lg:text-7xl font-light tracking-wide mb-6 text-white drop-shadow-2xl">
            Elevate Your Wellness
          </h1>
        </div>

        {/* Main Hero Image Area */}
        <div className="relative min-h-[600px] flex items-center justify-center">

            {/* Bottom Info Bar */}
            <div className="absolute bottom-0 left-0 right-0 py-6">
              <div className="max-w-5xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-center md:text-left">
                  <p className="text-sm text-white/80 mb-1">Starting from</p>
                  <p className="text-2xl font-sans font-semibold text-white">$49<span className="text-base font-normal">/month</span></p>
                </div>
                <button 
                  onClick={() => navigate('/pricing')}
                  className="btn-luxury shadow-xl"
                >
                  Begin Your Journey
                </button>
                <div className="text-center md:text-right">
                  <p className="text-sm text-white/80 mb-1">AI-Powered</p>
                  <p className="text-lg font-medium text-white">Personalized Plans</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action Below */}
          <div className="mt-12 text-center">
            <p className="text-white drop-shadow-lg mb-6 text-lg">
              Transform your lifestyle with our luxury fitness experience
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => navigate('/pricing')}
                className="btn-luxury shadow-xl"
              >
                Explore Programs
              </button>
              <button className="bg-white/20 backdrop-blur-md px-8 py-4 text-white font-medium tracking-wider uppercase text-sm border-2 border-white/40 hover:bg-white hover:text-luxury-dark transition-all duration-300 shadow-xl">
                Talk to AI Coach
              </button>
            </div>
          </div>
        </div>
    </section>
  )
}

export default Hero
