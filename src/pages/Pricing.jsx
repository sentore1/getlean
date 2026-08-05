import React, { useState } from 'react'
import { Check, X, Dumbbell, Apple, Sparkles, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { createCheckoutSession } from '../lib/polar'
import { getCurrentUser } from '../lib/supabase'

const Pricing = () => {
  const navigate = useNavigate()
  const [billingCycle, setBillingCycle] = useState('monthly') // monthly or annual
  const [processingPlan, setProcessingPlan] = useState(null)

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 15,
      polarProductId: 'prod_starter_workout', // Replace with your Polar product ID
      description: 'Perfect for beginners starting their fitness journey',
      popular: false,
      includes: {
        workoutPlan: true,
        mealPlan: false,
      },
      features: [
        'AI-generated workout plans',
        'Basic exercise library (100+ exercises)',
        'Progress tracking',
        'Weekly plan updates',
        'Email support',
      ],
      notIncluded: [
        'Personalized meal plans',
        'Nutrition tracking',
        'Recipe database',
        'Priority support',
      ]
    },
    {
      id: 'essential',
      name: 'Essential',
      price: 29,
      polarProductId: 'prod_essential_choice', // Replace with your Polar product ID
      description: 'Get either complete workout or nutrition guidance',
      popular: false,
      includes: {
        workoutPlan: 'choose-one',
        mealPlan: 'choose-one',
      },
      features: [
        'Choose: Advanced Workout Plan OR Meal Plan',
        'AI-powered personalization',
        'Comprehensive tracking',
        'Advanced analytics',
        'Video demonstrations',
        'Priority email support',
      ],
      notIncluded: [
        'Both workout & meal plans',
        '24/7 support',
        'Personal coaching calls',
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 39,
      polarProductId: 'prod_premium_complete', // Replace with your Polar product ID
      description: 'Complete fitness and nutrition solution',
      popular: true,
      includes: {
        workoutPlan: true,
        mealPlan: true,
      },
      features: [
        'AI workout plans (personalized)',
        'Custom meal plans with macros',
        'Full exercise library (500+ exercises)',
        'Recipe database (300+ recipes)',
        'Progress photos & body measurements',
        'Nutrition & supplement guidance',
        'Priority support',
        'Weekly AI coach check-ins',
      ],
      notIncluded: [
        'Live coaching sessions',
        'Custom supplement recommendations',
      ]
    },
    {
      id: 'elite',
      name: 'Elite',
      price: 49,
      polarProductId: 'prod_elite_ultimate', // Replace with your Polar product ID
      description: 'Everything you need for total transformation',
      popular: false,
      includes: {
        workoutPlan: true,
        mealPlan: true,
        extras: true,
      },
      features: [
        'Everything in Premium, plus:',
        'Advanced AI coaching with GPT-4',
        'Personalized supplement plans',
        'Recovery & wellness tracking',
        'Mental wellness resources',
        'Habit tracking & accountability',
        'Live group coaching sessions (2x/month)',
        '24/7 priority support',
        'Exclusive community access',
        'Monthly body composition analysis',
      ],
      notIncluded: []
    }
  ]

  const getAnnualPrice = (monthlyPrice) => {
    return Math.round(monthlyPrice * 12 * 0.8) // 20% discount
  }

  const handleSelectPlan = async (plan) => {
    setProcessingPlan(plan.id)

    try {
      // TEMPORARY: Skip authentication for testing
      // Get email from user
      const userEmail = prompt('Enter your email to proceed with checkout:')
      
      if (!userEmail || !userEmail.includes('@')) {
        alert('Please enter a valid email address')
        setProcessingPlan(null)
        return
      }

      // Create Polar checkout session without requiring login
      const checkout = await createCheckoutSession(
        plan.polarProductId, // Use the Polar product ID
        `${window.location.origin}/success?plan=${plan.id}`, // Success URL
        {
          email: userEmail,
          name: userEmail.split('@')[0],
          metadata: {
            planId: plan.id,
            planName: plan.name,
            price: plan.price
          }
        }
      )

      // Redirect to Polar checkout
      if (checkout && checkout.url) {
        window.location.href = checkout.url
      } else {
        throw new Error('No checkout URL received from Polar')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert(`Failed to start checkout: ${error.message}\n\nPlease check:\n1. Your Polar Organization ID is set in .env.local\n2. You have created products in your Polar dashboard\n3. Your product IDs match your Polar products\n4. Your Polar access token is valid`)
      setProcessingPlan(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-wide mb-4">
            Choose Your <span className="text-gradient">Wellness Plan</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Flexible pricing that grows with your fitness goals. All plans include AI-powered guidance.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white rounded-full p-1 shadow-md">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-luxury-dark text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'annual'
                  ? 'bg-luxury-dark text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annual
              <span className="ml-2 text-xs text-luxury-gold">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => {
            const displayPrice = billingCycle === 'annual' 
              ? getAnnualPrice(plan.price) 
              : plan.price

            return (
              <div
                key={plan.id}
                className={`luxury-card p-6 relative flex flex-col ${
                  plan.popular ? 'ring-2 ring-luxury-gold transform scale-105 z-10' : ''
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-luxury-gold text-white px-4 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-6">
                  <h3 className="font-serif text-2xl mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 min-h-[40px]">{plan.description}</p>
                  
                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-serif">${displayPrice}</span>
                      <span className="text-gray-600 ml-2">
                        {billingCycle === 'annual' ? '/year' : '/month'}
                      </span>
                    </div>
                    {billingCycle === 'annual' && (
                      <p className="text-xs text-luxury-gold mt-1">
                        ${plan.price}/mo billed annually
                      </p>
                    )}
                  </div>

                  {/* What's Included Icons */}
                  <div className="flex justify-center items-center space-x-4 mb-4 pb-4 border-b border-gray-200">
                    {plan.includes.workoutPlan === true && (
                      <div className="flex flex-col items-center">
                        <Dumbbell className="w-6 h-6 text-luxury-gold mb-1" />
                        <span className="text-xs text-gray-700">Workout</span>
                      </div>
                    )}
                    {plan.includes.mealPlan === true && (
                      <div className="flex flex-col items-center">
                        <Apple className="w-6 h-6 text-luxury-gold mb-1" />
                        <span className="text-xs text-gray-700">Meal Plan</span>
                      </div>
                    )}
                    {plan.includes.workoutPlan === 'choose-one' && (
                      <div className="flex flex-col items-center">
                        <div className="flex items-center space-x-1">
                          <Dumbbell className="w-5 h-5 text-gray-400" />
                          <span className="text-xs">or</span>
                          <Apple className="w-5 h-5 text-gray-400" />
                        </div>
                        <span className="text-xs text-gray-700 mt-1">Choose One</span>
                      </div>
                    )}
                    {plan.includes.extras && (
                      <div className="flex flex-col items-center">
                        <Sparkles className="w-6 h-6 text-luxury-gold mb-1" />
                        <span className="text-xs text-gray-700">+ Extras</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleSelectPlan(plan)}
                  disabled={processingPlan === plan.id}
                  className={`w-full mb-6 ${
                    plan.popular ? 'btn-luxury' : 'btn-luxury-outline'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {processingPlan === plan.id ? (
                    <span className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></div>
                      Processing...
                    </span>
                  ) : (
                    <>
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2 inline" />
                    </>
                  )}
                </button>

                {/* Features List */}
                <div className="space-y-3 flex-1">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2 opacity-40">
                      <X className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Trust Indicators */}
        <div className="text-center mb-12">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-luxury-gold" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-luxury-gold" />
              <span>14-Day Money Back Guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-luxury-gold" />
              <span>No Setup Fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-luxury-gold" />
              <span>Secure Payment</span>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            <div className="luxury-card p-6">
              <h3 className="font-medium mb-2">Can I switch plans later?</h3>
              <p className="text-sm text-gray-600">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.
              </p>
            </div>

            <div className="luxury-card p-6">
              <h3 className="font-medium mb-2">What's included in the workout plan?</h3>
              <p className="text-sm text-gray-600">
                AI-generated personalized workout routines based on your goals, fitness level, and available equipment. Includes exercise videos, form tips, and progress tracking.
              </p>
            </div>

            <div className="luxury-card p-6">
              <h3 className="font-medium mb-2">What's included in the meal plan?</h3>
              <p className="text-sm text-gray-600">
                Custom meal plans with macro breakdowns, recipes, shopping lists, and nutrition guidance tailored to your dietary preferences and goals.
              </p>
            </div>

            <div className="luxury-card p-6">
              <h3 className="font-medium mb-2">Is there a free trial?</h3>
              <p className="text-sm text-gray-600">
                We offer a 14-day money-back guarantee. If you're not satisfied within the first 14 days, we'll refund your payment in full.
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <h3 className="font-serif text-2xl mb-4">Still have questions?</h3>
          <p className="text-gray-600 mb-6">
            Our team is here to help you find the perfect plan
          </p>
          <button className="btn-luxury-outline">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  )
}

export default Pricing
