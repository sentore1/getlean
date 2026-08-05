import React from 'react'
import { MessageSquare, Video, Target, TrendingUp, Award, Users, Calendar, Zap } from 'lucide-react'

const Coaching = () => {
  const coachingServices = [
    {
      icon: <MessageSquare className="w-12 h-12" />,
      title: 'AI Chat Coaching',
      price: 'Included in all plans',
      description: '24/7 instant AI coach powered by advanced GPT-4',
      features: [
        'Instant answers to fitness & nutrition questions',
        'Workout form corrections',
        'Meal planning assistance',
        'Motivation and accountability',
        'Progress analysis and recommendations',
        'Unlimited messages',
      ],
      availability: 'Available 24/7',
      responseTime: 'Instant',
    },
    {
      icon: <Video className="w-12 h-12" />,
      title: '1-on-1 Video Coaching',
      price: '+$99/month (2 sessions)',
      description: 'Personal coaching sessions with certified trainers',
      features: [
        '2 x 30-minute video calls per month',
        'Personalized program design',
        'Form check and technique refinement',
        'Goal setting and progress reviews',
        'Custom workout and meal plan adjustments',
        'Direct messaging with your coach',
      ],
      availability: 'Book sessions in advance',
      responseTime: 'Within 24 hours',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Group Coaching',
      price: 'Included in Elite plan',
      description: 'Live group sessions with expert coaches',
      features: [
        '2 live group sessions per month',
        'Interactive Q&A with coaches',
        'Community support and motivation',
        'Topic-focused workshops',
        'Networking with like-minded members',
        'Recordings available for replay',
      ],
      availability: 'Scheduled monthly',
      responseTime: 'Live participation',
    },
  ]

  const coachingProcess = [
    {
      step: 1,
      title: 'Initial Assessment',
      description: 'Complete comprehensive fitness and lifestyle evaluation',
      icon: <Target className="w-8 h-8" />,
      details: [
        'Current fitness level assessment',
        'Health history and injuries',
        'Goal setting (short & long term)',
        'Lifestyle and schedule analysis',
        'Dietary preferences and restrictions',
      ]
    },
    {
      step: 2,
      title: 'Custom Plan Creation',
      description: 'AI creates your personalized program',
      icon: <Zap className="w-8 h-8" />,
      details: [
        'Customized workout split',
        'Personalized meal plan',
        'Progressive overload strategy',
        'Recovery and wellness protocols',
        'Supplement recommendations',
      ]
    },
    {
      step: 3,
      title: 'Execution & Tracking',
      description: 'Follow your plan and track progress',
      icon: <TrendingUp className="w-8 h-8" />,
      details: [
        'Log workouts and meals',
        'Track body measurements',
        'Monitor strength gains',
        'Weekly progress photos',
        'Daily check-ins with AI coach',
      ]
    },
    {
      step: 4,
      title: 'Continuous Optimization',
      description: 'AI adapts your program based on results',
      icon: <Award className="w-8 h-8" />,
      details: [
        'Weekly plan adjustments',
        'Progress analysis',
        'Plateau breaking strategies',
        'Form feedback and corrections',
        'Motivation and accountability',
      ]
    },
  ]

  const coachingTopics = {
    'Nutrition Coaching': [
      'Macro calculation and meal planning',
      'Restaurant and travel eating strategies',
      'Supplement recommendations',
      'Meal prep and cooking tips',
      'Managing cravings and hunger',
      'Nutrition for specific goals (bulk/cut/maintain)',
    ],
    'Training Coaching': [
      'Exercise form and technique',
      'Program design and periodization',
      'Breaking through plateaus',
      'Injury prevention and recovery',
      'Training split optimization',
      'Progressive overload strategies',
    ],
    'Lifestyle Coaching': [
      'Sleep optimization',
      'Stress management',
      'Time management and scheduling',
      'Building sustainable habits',
      'Balancing fitness with life',
      'Social situations and alcohol',
    ],
    'Mindset Coaching': [
      'Goal setting and visualization',
      'Overcoming mental barriers',
      'Building discipline and consistency',
      'Managing setbacks and failures',
      'Developing growth mindset',
      'Confidence building',
    ],
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl sm:text-6xl mb-4">
            <span className="text-gradient">AI & Expert Coaching</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get personalized guidance from AI coaches and certified fitness professionals
          </p>
        </div>

        {/* Coaching Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {coachingServices.map((service, idx) => (
            <div key={idx} className="luxury-card p-8">
              <div className="text-luxury-gold mb-4">{service.icon}</div>
              <h3 className="font-serif text-2xl mb-2">{service.title}</h3>
              <p className="text-luxury-gold font-medium mb-3">{service.price}</p>
              <p className="text-gray-600 mb-6">{service.description}</p>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start">
                    <span className="text-luxury-gold mr-2">✓</span>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-gray-200">
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="text-gray-600">Availability:</span>
                  <span className="font-medium">{service.availability}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Response time:</span>
                  <span className="font-medium">{service.responseTime}</span>
                </div>
              </div>

              <button className="w-full mt-6 btn-luxury-outline">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Coaching Process */}
        <div className="mb-16">
          <h2 className="font-serif text-4xl text-center mb-12">Our Coaching Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coachingProcess.map((phase, idx) => (
              <div key={idx} className="luxury-card p-6 relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-luxury-gold text-white rounded-full flex items-center justify-center font-bold text-xl">
                  {phase.step}
                </div>
                <div className="text-luxury-gold mb-4 mt-4">{phase.icon}</div>
                <h3 className="font-serif text-xl mb-2">{phase.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{phase.description}</p>
                <ul className="space-y-2">
                  {phase.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-xs text-gray-700 flex items-start">
                      <span className="text-luxury-gold mr-1">•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Coaching Topics */}
        <div className="luxury-card p-8 mb-16">
          <h2 className="font-serif text-3xl text-center mb-8">What You Can Ask Your Coach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(coachingTopics).map(([category, topics], idx) => (
              <div key={idx}>
                <h3 className="font-medium text-xl mb-4 text-luxury-dark">{category}</h3>
                <ul className="space-y-2">
                  {topics.map((topic, tIdx) => (
                    <li key={tIdx} className="text-sm text-gray-700 flex items-start">
                      <MessageSquare className="w-4 h-4 text-luxury-gold mr-2 mt-0.5 flex-shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="luxury-card p-8 bg-gradient-to-r from-luxury-gold/10 to-luxury-brown/10 mb-16">
          <h2 className="font-serif text-3xl text-center mb-8">Coaching Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💪</span>
              </div>
              <p className="font-medium mb-2">Sarah M.</p>
              <p className="text-sm text-gray-600 mb-2">Lost 30 lbs in 4 months</p>
              <p className="text-xs text-gray-600 italic">
                "The AI coach kept me accountable every single day. Game changer!"
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏋️</span>
              </div>
              <p className="font-medium mb-2">Mike R.</p>
              <p className="text-sm text-gray-600 mb-2">Gained 15 lbs muscle</p>
              <p className="text-xs text-gray-600 italic">
                "Personal coaching sessions helped perfect my form and break plateaus"
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-luxury-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <p className="font-medium mb-2">Jessica L.</p>
              <p className="text-sm text-gray-600 mb-2">Transformed lifestyle</p>
              <p className="text-xs text-gray-600 italic">
                "Coaching helped me build sustainable habits that stick for life"
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-4">Ready to Get Coached?</h3>
            <p className="text-gray-600 mb-6">
              Start with AI coaching included in all plans, or upgrade to personal coaching
            </p>
            <div className="flex justify-center gap-4">
              <button className="btn-luxury">
                Start Free Trial
              </button>
              <button className="btn-luxury-outline">
                Talk to AI Coach Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Coaching
