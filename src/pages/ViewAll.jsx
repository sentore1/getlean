import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Dumbbell, Apple, Heart, MessageSquare, ArrowRight, Target, Zap, Users } from 'lucide-react'

const ViewAll = () => {
  const navigate = useNavigate()

  const allPrograms = [
    {
      category: 'Workouts',
      icon: <Dumbbell className="w-8 h-8" />,
      bgColor: 'from-blue-500/20 to-blue-600/20',
      items: [
        {
          title: 'Muscle Building Program',
          description: '4-day split for maximum hypertrophy and strength gains',
          duration: '12 weeks',
          level: 'Intermediate-Advanced',
          features: ['Progressive overload', 'Compound movements', 'Hypertrophy focus'],
          link: '/workouts'
        },
        {
          title: 'Fat Loss Workout Plan',
          description: '5-day plan combining strength training and cardio',
          duration: '8 weeks',
          level: 'All Levels',
          features: ['HIIT cardio', 'Full body circuits', 'High calorie burn'],
          link: '/workouts'
        },
        {
          title: 'Strength Training',
          description: 'Build raw power with compound lifts',
          duration: '16 weeks',
          level: 'Advanced',
          features: ['Low rep ranges', 'Heavy weights', 'Long rest periods'],
          link: '/workouts'
        }
      ]
    },
    {
      category: 'Nutrition',
      icon: <Apple className="w-8 h-8" />,
      bgColor: 'from-green-500/20 to-green-600/20',
      items: [
        {
          title: 'Muscle Gain Meal Plan',
          description: 'High protein, high calorie plan for lean muscle growth',
          duration: 'Ongoing',
          level: '2800 calories',
          features: ['200g protein', '7 meals per day', 'Macro tracking'],
          link: '/nutrition'
        },
        {
          title: 'Fat Loss Meal Plan',
          description: 'High protein, moderate fat, lower carb for fat loss',
          duration: 'Ongoing',
          level: '1800 calories',
          features: ['180g protein', '6 meals per day', 'Sustainable deficit'],
          link: '/nutrition'
        },
        {
          title: 'Flexible Dieting',
          description: 'Hit your macros while enjoying your favorite foods',
          duration: 'Lifestyle',
          level: 'All Levels',
          features: ['No restrictions', 'Macro flexibility', 'Sustainable'],
          link: '/nutrition'
        }
      ]
    },
    {
      category: 'Wellness',
      icon: <Heart className="w-8 h-8" />,
      bgColor: 'from-purple-500/20 to-purple-600/20',
      items: [
        {
          title: 'Sleep Optimization',
          description: 'Improve sleep quality for better recovery',
          duration: '4 weeks',
          level: 'All Levels',
          features: ['Sleep hygiene', 'Circadian rhythm', 'Recovery boost'],
          link: '/wellness'
        },
        {
          title: 'Stress Management',
          description: 'Reduce cortisol and manage daily stress',
          duration: 'Ongoing',
          level: 'All Levels',
          features: ['Meditation', 'Breathing exercises', 'Lower cortisol'],
          link: '/wellness'
        },
        {
          title: 'Recovery & Mobility',
          description: 'Optimize recovery and prevent injuries',
          duration: 'Daily',
          level: 'All Levels',
          features: ['Stretching', 'Foam rolling', 'Injury prevention'],
          link: '/wellness'
        }
      ]
    },
    {
      category: 'Coaching',
      icon: <MessageSquare className="w-8 h-8" />,
      bgColor: 'from-orange-500/20 to-orange-600/20',
      items: [
        {
          title: 'AI Chat Coaching',
          description: '24/7 instant coaching powered by GPT-4',
          duration: 'Always Available',
          level: 'Included',
          features: ['Instant answers', 'Form corrections', 'Unlimited chat'],
          link: '/coaching'
        },
        {
          title: '1-on-1 Video Coaching',
          description: 'Personal coaching with certified trainers',
          duration: '2 sessions/month',
          level: '+$99/month',
          features: ['Video calls', 'Custom plans', 'Direct messaging'],
          link: '/coaching'
        },
        {
          title: 'Group Coaching',
          description: 'Live group sessions with expert coaches',
          duration: '2 sessions/month',
          level: 'Elite Plan',
          features: ['Live sessions', 'Community support', 'Q&A workshops'],
          link: '/coaching'
        }
      ]
    }
  ]

  const quickStats = [
    { icon: <Dumbbell className="w-6 h-6" />, label: 'Workout Programs', value: '50+' },
    { icon: <Apple className="w-6 h-6" />, label: 'Meal Plans', value: '100+' },
    { icon: <Target className="w-6 h-6" />, label: 'Success Rate', value: '94%' },
    { icon: <Users className="w-6 h-6" />, label: 'Active Members', value: '10k+' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl sm:text-6xl mb-4">
            <span className="text-gradient">All Programs</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our comprehensive collection of fitness, nutrition, wellness, and coaching programs
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {quickStats.map((stat, idx) => (
            <div key={idx} className="luxury-card p-6 text-center">
              <div className="text-luxury-gold mb-2 flex justify-center">{stat.icon}</div>
              <p className="text-3xl font-bold text-luxury-dark mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* All Programs by Category */}
        {allPrograms.map((category, categoryIdx) => (
          <div key={categoryIdx} className="mb-16">
            {/* Category Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="text-luxury-gold mr-3">{category.icon}</div>
                <h2 className="font-serif text-4xl">{category.category}</h2>
              </div>
              <button
                onClick={() => navigate(category.items[0].link)}
                className="text-luxury-gold hover:text-luxury-gold/80 font-medium flex items-center transition-colors"
              >
                View All {category.category}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>

            {/* Programs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((program, programIdx) => (
                <div
                  key={programIdx}
                  className="luxury-card overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow"
                  onClick={() => navigate(program.link)}
                >
                  {/* Program Image/Icon Area */}
                  <div className={`h-48 bg-gradient-to-br ${category.bgColor} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                    <div className="text-luxury-gold text-6xl">{category.icon}</div>
                  </div>

                  {/* Program Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl mb-2 group-hover:text-luxury-gold transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{program.description}</p>

                    {/* Meta Info */}
                    <div className="flex justify-between items-center text-xs text-gray-500 mb-4 pb-4 border-b border-gray-200">
                      <div>
                        <span className="font-medium text-gray-700">Duration:</span>
                        <span className="ml-1">{program.duration}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Level:</span>
                        <span className="ml-1">{program.level}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-2 mb-4">
                      {program.features.map((feature, featureIdx) => (
                        <div key={featureIdx} className="flex items-center text-sm text-gray-700">
                          <Zap className="w-4 h-4 text-luxury-gold mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <button className="w-full btn-luxury-outline group-hover:btn-luxury transition-all">
                      Start Program
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Bottom CTA */}
        <div className="mt-16">
          <div className="luxury-card p-8 bg-gradient-to-r from-luxury-gold/10 to-luxury-brown/10 text-center">
            <h3 className="font-serif text-3xl mb-4">Ready to Transform Your Life?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of members achieving their fitness goals with our AI-powered programs
            </p>
            <div className="flex justify-center gap-4">
              <button onClick={() => navigate('/pricing')} className="btn-luxury">
                View Pricing Plans
              </button>
              <button onClick={() => navigate('/signup')} className="btn-luxury-outline">
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewAll
