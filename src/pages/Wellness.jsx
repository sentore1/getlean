import React from 'react'
import { Heart, Brain, Moon, Smile, Wind, Sparkles } from 'lucide-react'

const Wellness = () => {
  const wellnessPrograms = [
    {
      icon: <Moon className="w-12 h-12" />,
      title: 'Sleep Optimization',
      description: 'Improve sleep quality for better recovery and performance',
      duration: '4 weeks',
      practices: [
        'Sleep hygiene assessment and improvement',
        'Circadian rhythm optimization',
        'Evening relaxation routines',
        'Sleep tracking and analysis',
        'Supplement recommendations (Magnesium, L-Theanine)',
      ],
      benefits: [
        'Faster muscle recovery',
        'Better hormonal balance',
        'Improved cognitive function',
        'Enhanced mood and energy',
      ]
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: 'Stress Management',
      description: 'Reduce cortisol and manage stress for optimal health',
      duration: 'Ongoing',
      practices: [
        'Meditation and mindfulness (10-20 min daily)',
        'Breathing exercises (Box breathing, 4-7-8)',
        'Progressive muscle relaxation',
        'Journaling for mental clarity',
        'Time management and boundary setting',
      ],
      benefits: [
        'Lower cortisol levels',
        'Better fat loss results',
        'Improved focus and productivity',
        'Enhanced emotional resilience',
      ]
    },
    {
      icon: <Wind className="w-12 h-12" />,
      title: 'Recovery & Mobility',
      description: 'Optimize recovery to prevent injury and enhance performance',
      duration: 'Daily practice',
      practices: [
        'Daily stretching routine (15-20 min)',
        'Foam rolling and myofascial release',
        'Yoga or Pilates (2x per week)',
        'Active recovery walks',
        'Cold therapy and contrast showers',
        'Weekly massage or bodywork',
      ],
      benefits: [
        'Reduced muscle soreness',
        'Better range of motion',
        'Injury prevention',
        'Faster workout recovery',
      ]
    },
    {
      icon: <Smile className="w-12 h-12" />,
      title: 'Mental Wellness',
      description: 'Build mental resilience and positive mindset',
      duration: 'Ongoing',
      practices: [
        'Gratitude practice (morning & evening)',
        'Positive affirmations',
        'Social connection and community',
        'Limiting screen time',
        'Pursuing hobbies and interests',
        'Professional therapy when needed',
      ],
      benefits: [
        'Improved motivation',
        'Better adherence to fitness plan',
        'Enhanced life satisfaction',
        'Stronger relationships',
      ]
    },
  ]

  const dailyRoutine = {
    morning: [
      { time: '6:00 AM', activity: 'Wake up at consistent time', duration: '5 min' },
      { time: '6:05 AM', activity: 'Hydrate (16-32 oz water)', duration: '5 min' },
      { time: '6:10 AM', activity: 'Morning stretching/mobility', duration: '10 min' },
      { time: '6:20 AM', activity: 'Meditation or breathing exercises', duration: '10 min' },
      { time: '6:30 AM', activity: 'Gratitude journaling', duration: '5 min' },
      { time: '6:35 AM', activity: 'Sunlight exposure (outside if possible)', duration: '10 min' },
    ],
    evening: [
      { time: '8:00 PM', activity: 'Dinner finished, no eating after', duration: '' },
      { time: '8:30 PM', activity: 'Evening walk or light yoga', duration: '20 min' },
      { time: '9:00 PM', activity: 'Screen-free time begins', duration: '' },
      { time: '9:15 PM', activity: 'Foam rolling or stretching', duration: '15 min' },
      { time: '9:30 PM', activity: 'Relaxing activity (reading, journaling)', duration: '30 min' },
      { time: '10:00 PM', activity: 'Prepare for bed (cool room, dark)', duration: '10 min' },
      { time: '10:10 PM', activity: 'Lights out - consistent bedtime', duration: '' },
    ]
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl sm:text-6xl mb-4">
            <span className="text-gradient">Wellness & Recovery</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Holistic approach to optimize your mind, body, and spirit for peak performance
          </p>
        </div>

        {/* Wellness Programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {wellnessPrograms.map((program, idx) => (
            <div key={idx} className="luxury-card p-8">
              <div className="flex items-start justify-between mb-4">
                <div className="text-luxury-gold">{program.icon}</div>
                <span className="text-sm font-medium text-luxury-gold">{program.duration}</span>
              </div>
              
              <h3 className="font-serif text-2xl mb-2">{program.title}</h3>
              <p className="text-gray-600 mb-6">{program.description}</p>

              <div className="mb-6">
                <h4 className="font-medium mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 text-luxury-gold mr-2" />
                  Daily Practices
                </h4>
                <ul className="space-y-2">
                  {program.practices.map((practice, pIdx) => (
                    <li key={pIdx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-luxury-gold mr-2">•</span>
                      {practice}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-3 flex items-center">
                  <Heart className="w-4 h-4 text-luxury-gold mr-2" />
                  Benefits
                </h4>
                <ul className="space-y-2">
                  {program.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-luxury-gold mr-2">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Daily Wellness Routine */}
        <div className="luxury-card p-8 mb-16">
          <h2 className="font-serif text-3xl mb-6 text-center">Optimal Daily Wellness Routine</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Morning Routine */}
            <div>
              <h3 className="font-medium text-xl mb-4 flex items-center">
                <Moon className="w-6 h-6 text-luxury-gold mr-2" />
                Morning Routine
              </h3>
              <div className="space-y-3">
                {dailyRoutine.morning.map((item, idx) => (
                  <div key={idx} className="flex items-start justify-between p-3 bg-luxury-cream/20 rounded-lg">
                    <div>
                      <p className="font-medium text-luxury-dark">{item.activity}</p>
                      <p className="text-xs text-gray-500">{item.time}</p>
                    </div>
                    {item.duration && (
                      <span className="text-sm text-luxury-gold font-medium">{item.duration}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Evening Routine */}
            <div>
              <h3 className="font-medium text-xl mb-4 flex items-center">
                <Moon className="w-6 h-6 text-luxury-gold mr-2" />
                Evening Routine
              </h3>
              <div className="space-y-3">
                {dailyRoutine.evening.map((item, idx) => (
                  <div key={idx} className="flex items-start justify-between p-3 bg-luxury-cream/20 rounded-lg">
                    <div>
                      <p className="font-medium text-luxury-dark">{item.activity}</p>
                      <p className="text-xs text-gray-500">{item.time}</p>
                    </div>
                    {item.duration && (
                      <span className="text-sm text-luxury-gold font-medium">{item.duration}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Wellness Tips */}
        <div className="luxury-card p-8 bg-gradient-to-r from-luxury-gold/10 to-luxury-brown/10">
          <h2 className="font-serif text-3xl mb-6 text-center">Key Wellness Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Brain className="w-10 h-10 mx-auto text-luxury-gold mb-3" />
              <h4 className="font-medium mb-2">Mind</h4>
              <p className="text-sm text-gray-600">
                Mental clarity through meditation, proper sleep, and stress management
              </p>
            </div>
            <div className="text-center">
              <Heart className="w-10 h-10 mx-auto text-luxury-gold mb-3" />
              <h4 className="font-medium mb-2">Body</h4>
              <p className="text-sm text-gray-600">
                Physical recovery through nutrition, movement, and adequate rest
              </p>
            </div>
            <div className="text-center">
              <Sparkles className="w-10 h-10 mx-auto text-luxury-gold mb-3" />
              <h4 className="font-medium mb-2">Spirit</h4>
              <p className="text-sm text-gray-600">
                Emotional well-being through gratitude, connection, and purpose
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-4">Start Your Wellness Journey</h3>
            <p className="text-gray-600 mb-6">
              Get personalized wellness recommendations based on your lifestyle and goals
            </p>
            <button className="btn-luxury">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Wellness
