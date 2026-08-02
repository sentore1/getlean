import React from 'react'
import { Dumbbell, Apple, Heart, Sparkles } from 'lucide-react'

const Programs = () => {
  const programs = [
    {
      icon: <Dumbbell className="w-12 h-12" />,
      title: 'Elite Strength',
      description: 'Build lean muscle with AI-optimized progressive overload',
      duration: '12 weeks',
      level: 'Intermediate',
      image: 'strength'
    },
    {
      icon: <Apple className="w-12 h-12" />,
      title: 'Premium Nutrition',
      description: 'Personalized meal plans with macro tracking',
      duration: 'Ongoing',
      level: 'All Levels',
      image: 'nutrition'
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Wellness Mastery',
      description: 'Holistic approach to mind, body, and spirit',
      duration: '8 weeks',
      level: 'Beginner',
      image: 'wellness'
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Body Transformation',
      description: 'Complete body recomposition with AI coaching',
      duration: '16 weeks',
      level: 'Advanced',
      image: 'transform'
    }
  ]

  return (
    <section className="py-24 bg-luxury-cream/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl mb-4">
            Curated <span className="text-gradient">Programs</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Each program is meticulously designed and powered by AI to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="luxury-card overflow-hidden group cursor-pointer"
            >
              <div className="h-64 bg-gradient-to-br from-luxury-gold/20 to-luxury-brown/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="text-luxury-gold">
                  {program.icon}
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="font-serif text-2xl mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <span className="text-gray-500">Duration:</span>
                    <span className="ml-2 font-medium">{program.duration}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Level:</span>
                    <span className="ml-2 font-medium">{program.level}</span>
                  </div>
                </div>
                
                <button className="w-full mt-6 btn-luxury-outline">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs
