import React from 'react'
import { Star } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Alexandra Chen',
      role: 'CEO & Fitness Enthusiast',
      content: 'LuxeFit transformed my approach to wellness. The AI coaching adapts perfectly to my hectic schedule.',
      rating: 5,
      image: 'AC'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Professional Athlete',
      content: 'The personalized training programs are on par with my personal coaches. Incredible technology.',
      rating: 5,
      image: 'MR'
    },
    {
      name: 'Sophie Laurent',
      role: 'Wellness Advocate',
      content: 'Finally, a platform that understands luxury and results. The nutrition plans are exquisite.',
      rating: 5,
      image: 'SL'
    }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl mb-4">
            Trusted by <span className="text-gradient">Excellence</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Join thousands of discerning individuals achieving their wellness goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="luxury-card p-8">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center font-serif text-luxury-gold mr-4">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
