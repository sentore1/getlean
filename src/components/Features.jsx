import React from 'react'
import { Sparkles, Brain, Target, TrendingUp } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Brain className="w-10 h-10" />,
      title: 'AI-Powered Coaching',
      description: 'Advanced Groq AI analyzes your progress and adapts your program in real-time for optimal results.'
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Personalized Plans',
      description: 'Custom workout and nutrition plans tailored to your unique goals, preferences, and lifestyle.'
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: 'Progress Tracking',
      description: 'Comprehensive analytics powered by Supabase to monitor every aspect of your fitness journey.'
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'Premium Experience',
      description: 'Luxury interface and exclusive features designed for those who demand excellence.'
    }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl mb-4">
            The <span className="text-gradient">Luxury</span> Difference
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Experience fitness redefined with cutting-edge AI technology and personalized guidance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="luxury-card p-8 text-center hover:transform hover:-translate-y-2"
            >
              <div className="text-luxury-gold mb-6 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl mb-4">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="font-serif text-4xl text-luxury-gold mb-2">10K+</p>
            <p className="text-gray-600 text-sm uppercase tracking-wider">Active Members</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-4xl text-luxury-gold mb-2">98%</p>
            <p className="text-gray-600 text-sm uppercase tracking-wider">Success Rate</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-4xl text-luxury-gold mb-2">50+</p>
            <p className="text-gray-600 text-sm uppercase tracking-wider">Expert Coaches</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-4xl text-luxury-gold mb-2">24/7</p>
            <p className="text-gray-600 text-sm uppercase tracking-wider">AI Support</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features
