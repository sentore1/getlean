import React, { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react'
import { polarConfig } from '../lib/polar'

const Success = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const planId = searchParams.get('plan')

  const planNames = {
    starter: 'Starter',
    essential: 'Essential',
    premium: 'Premium',
    elite: 'Elite'
  }

  useEffect(() => {
    // Here you would verify the payment with Polar webhook
    // and update the user's subscription status in Supabase
    console.log('Payment successful for plan:', planId)
  }, [planId])

  return (
    <div className="min-h-screen bg-gradient-to-b from-luxury-cream/30 to-white pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Demo Mode Notice */}
        {polarConfig.demoMode && (
          <div className="mb-8 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <p className="text-blue-800 text-sm">
              <strong>Demo Mode:</strong> This is a simulated success page. 
              Configure Polar to enable real payments.
            </p>
          </div>
        )}

        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl mb-4">
            Welcome to <span className="text-gradient">LuxeFit</span>!
          </h1>
          
          <p className="text-xl text-gray-600 mb-2">
            Your {planNames[planId] || 'Premium'} membership is now active
          </p>
          
          <p className="text-gray-500">
            Get ready to transform your fitness journey with AI-powered guidance
          </p>
        </div>

        {/* What's Next */}
        <div className="luxury-card p-8 mb-8">
          <h2 className="font-serif text-2xl mb-6 flex items-center">
            <Sparkles className="w-6 h-6 text-luxury-gold mr-2" />
            What's Next?
          </h2>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-luxury-gold text-white flex items-center justify-center font-medium flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-medium mb-1">Complete Your Profile</h3>
                <p className="text-sm text-gray-600">
                  Tell us about your fitness goals, experience level, and preferences to get personalized plans
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-luxury-gold text-white flex items-center justify-center font-medium flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-medium mb-1">Get Your First Workout Plan</h3>
                <p className="text-sm text-gray-600">
                  Our AI will generate a customized workout routine based on your profile
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-luxury-gold text-white flex items-center justify-center font-medium flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-medium mb-1">Track Your Progress</h3>
                <p className="text-sm text-gray-600">
                  Log workouts, meals, and measurements to see your transformation
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-luxury-gold text-white flex items-center justify-center font-medium flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-medium mb-1">Chat with AI Coach</h3>
                <p className="text-sm text-gray-600">
                  Get instant answers to your fitness and nutrition questions 24/7
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-luxury py-4 flex items-center justify-center"
          >
            Go to Dashboard
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="btn-luxury-outline py-4"
          >
            Back to Home
          </button>
        </div>

        {/* Email Confirmation */}
        <div className="text-center text-sm text-gray-600">
          <p>
            📧 A confirmation email has been sent to your inbox with your receipt and account details.
          </p>
        </div>

        {/* Support */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-2">
            Need help getting started?
          </p>
          <button className="text-luxury-gold hover:underline text-sm font-medium">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  )
}

export default Success
