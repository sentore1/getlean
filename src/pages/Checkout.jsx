import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Check, Lock, ArrowLeft } from 'lucide-react'

const Checkout = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const planId = searchParams.get('plan')

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    acceptTerms: false,
  })

  const plans = {
    starter: { name: 'Starter', price: 15, includes: 'Workout Plan' },
    essential: { name: 'Essential', price: 25, includes: 'Workout OR Meal Plan' },
    premium: { name: 'Premium', price: 35, includes: 'Workout + Meal Plan' },
    elite: { name: 'Elite', price: 45, includes: 'Complete Package' },
  }

  const selectedPlan = plans[planId] || plans.premium

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle payment processing here
    console.log('Processing payment...', formData)
    alert('Payment processing would happen here. Integration with Polar.sh or Stripe needed.')
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Back Button */}
        <button
          onClick={() => navigate('/pricing')}
          className="flex items-center text-gray-600 hover:text-luxury-dark mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Pricing
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Checkout Form */}
          <div>
            <h1 className="font-serif text-4xl mb-8">Secure Checkout</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div>
                <h2 className="font-medium mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div>
                <h2 className="font-medium mb-4">Payment Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                      maxLength="19"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="4242 4242 4242 4242"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        name="expiry"
                        value={formData.expiry}
                        onChange={handleChange}
                        required
                        maxLength="5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">CVC</label>
                      <input
                        type="text"
                        name="cvc"
                        value={formData.cvc}
                        onChange={handleChange}
                        required
                        maxLength="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                        placeholder="123"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  required
                  className="mt-1 w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold"
                />
                <label className="text-sm text-gray-700">
                  I agree to the <a href="#" className="text-luxury-gold hover:underline">Terms of Service</a> and <a href="#" className="text-luxury-gold hover:underline">Privacy Policy</a>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-luxury py-4 text-lg"
                disabled={!formData.acceptTerms}
              >
                <Lock className="w-5 h-5 mr-2 inline" />
                Complete Purchase - ${selectedPlan.price}/month
              </button>

              {/* Security Notice */}
              <p className="text-xs text-gray-500 text-center">
                <Lock className="w-3 h-3 inline mr-1" />
                Your payment information is encrypted and secure
              </p>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="luxury-card p-8 sticky top-24">
              <h2 className="font-serif text-2xl mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-700">Plan</span>
                  <span className="font-medium">{selectedPlan.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Includes</span>
                  <span className="text-sm text-gray-600">{selectedPlan.includes}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Billing</span>
                  <span className="text-sm text-gray-600">Monthly</span>
                </div>
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">${selectedPlan.price}.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">$0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-medium">Total Due Today</span>
                <span className="font-serif text-3xl">${selectedPlan.price}</span>
              </div>

              {/* What's Included */}
              <div className="bg-luxury-cream/30 rounded-lg p-6">
                <h3 className="font-medium mb-4">What's Included</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                    <span className="text-sm text-gray-700">AI-powered personalization</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                    <span className="text-sm text-gray-700">Progress tracking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                    <span className="text-sm text-gray-700">Mobile app access</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                    <span className="text-sm text-gray-700">Cancel anytime</span>
                  </div>
                </div>
              </div>

              {/* Money Back Guarantee */}
              <div className="mt-6 text-center">
                <div className="inline-flex items-center space-x-2 text-sm text-luxury-gold">
                  <Check className="w-4 h-4" />
                  <span>14-Day Money Back Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
