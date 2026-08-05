import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Programs from './components/Programs'
import Testimonials from './components/Testimonials'
import AIAssistant from './components/AIAssistant'
import Dashboard from './components/Dashboard'
import Footer from './components/Footer'
import Pricing from './pages/Pricing'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Workouts from './pages/Workouts'
import Nutrition from './pages/Nutrition'
import Wellness from './pages/Wellness'
import Coaching from './pages/Coaching'
import ViewAll from './pages/ViewAll'

function AppContent() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Check initial auth state
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleDashboardClick = () => {
    if (user) {
      navigate('/dashboard')
    } else {
      navigate('/signin')
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onDashboardClick={handleDashboardClick} user={user} />
      
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Features />
            <Programs />
            <Testimonials />
          </>
        } />
        <Route path="/view-all" element={<ViewAll />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/wellness" element={<Wellness />} />
        <Route path="/coaching" element={<Coaching />} />
      </Routes>
      
      <AIAssistant />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
