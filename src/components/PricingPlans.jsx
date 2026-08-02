import React, { useState, useEffect } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { getProducts, createCheckoutSession } from '../lib/polar'
import { getCurrentUser } from '../lib/supabase'

const PricingPlans = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [processingCheckout, setProcessingCheckout] = useState(null)

  // Predefined plan features (since Polar doesn't store these)
  const planFeatures = {
    'Elite Training': [
      'AI-powered workout plans',
      'Custom exercise library',
      'Progress tracking & analytics',
      'Video demonstrations',
      'Weekly plan adjustments',
      'Email support'
    ],
    'Premium Nutrition': [
      'Personalized meal plans',
      'Macro calculator',
      'Recipe database (500+)',
      'Shopping list generator',
      'Nutrition coaching',
      'Priority support'
    ],
    'Complete Wellness': [
      'Everything in Elite Training',
      'Everything in Premium Nutrition',
      'Dedicated AI wellness coach',
      'Mental health resources',
      'Recovery tracking',
      '24/7 priority support',
      'Exclusive community access'
    ]
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const data = await getProducts()
      setProducts(data.products || [])
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubscribe = async (productId, productName) => {
    setProcessingCheckout(productId)

    try {
      // Get current user
      const user = await getCurrentUser()

      if (!user) {
        alert('Please sign in to subscribe')
        setProcessingCheckout(null)
        return
      }

      // Create checkout session
      const checkout = await createCheckoutSession(
        productId,
        `${window.location.origin}/dashboard?subscription=success`,
        {
          email: user.email,
          name: user.user_metadata?.name || user.email,
          metadata: {
            userId: user.id
          }
        }
      )

      // Redirect to Polar checkout
      if (checkout.url) {
        window.location.href = checkout.url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Failed to start checkout. Please try again.')
    } finally {
      setProcessingCheckout(null)
    }
  }

  if (loading) {
    return (
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading pricing plans...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 bg-gradient-to-b from-white to-luxury-cream/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl mb-4">
            Choose Your <span className="text-gradient">Wellness Journey</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Select the perfect plan to elevate your fitness and wellness
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => {
            const features = planFeatures[product.name] || []
            const isPopular = index === 1 // Middle plan is popular
            const price = product.price / 100 // Convert cents to dollars

            return (
              <div
                key={product.id}
                className={`luxury-card p-8 relative ${
                  isPopular ? 'ring-2 ring-luxury-gold transform scale-105' : ''
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-luxury-gold text-white px-6 py-2 rounded-full text-sm font-medium flex items-center space-x-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Plan Name */}
                <h3 className="font-serif text-2xl mb-2">{product.name}</h3>
                
                {/* Description */}
                {product.description && (
                  <p className="text-gray-600 text-sm mb-6">{product.description}</p>
                )}

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline">
                    <span className="text-5xl font-serif">${price}</span>
                    <span className="text-gray-600 ml-2">/month</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Billed monthly, cancel anytime</p>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleSubscribe(product.id, product.name)}
                  disabled={processingCheckout === product.id}
                  className={`w-full mb-8 ${
                    isPopular ? 'btn-luxury' : 'btn-luxury-outline'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {processingCheckout === product.id ? (
                    <span className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Processing...
                    </span>
                  ) : (
                    'Get Started'
                  )}
                </button>

                {/* Features */}
                <div className="space-y-4">
                  <p className="text-sm font-medium text-gray-900 mb-4">What's included:</p>
                  {features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 mb-4">Trusted by 10,000+ members worldwide</p>
          <div className="flex justify-center items-center space-x-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-luxury-gold" />
              <span className="text-sm">Cancel Anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-luxury-gold" />
              <span className="text-sm">Secure Payments</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-luxury-gold" />
              <span className="text-sm">Money-Back Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingPlans
