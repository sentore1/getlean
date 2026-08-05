import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, TrendingUp, Target, Calendar, Flame, Award, ArrowLeft, LogOut } from 'lucide-react'
import { getUserWorkouts, getUserMeals, getCurrentUser } from '../lib/supabase'
import { analyzeProgress } from '../lib/groq'
import { supabase } from '../lib/supabase'

const Dashboard = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({
    workoutsThisWeek: 0,
    caloriesBurned: 0,
    mealsLogged: 0,
    streakDays: 0
  })
  const [aiInsight, setAiInsight] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const currentUser = await getCurrentUser()
      if (currentUser) {
        setUser(currentUser)
        
        const { data: workouts } = await getUserWorkouts(currentUser.id)
        const { data: meals } = await getUserMeals(currentUser.id)
        
        // Calculate stats
        const thisWeekWorkouts = workouts?.filter(w => {
          const workoutDate = new Date(w.created_at)
          const weekAgo = new Date()
          weekAgo.setDate(weekAgo.getDate() - 7)
          return workoutDate >= weekAgo
        }).length || 0

        setStats({
          workoutsThisWeek: thisWeekWorkouts,
          caloriesBurned: thisWeekWorkouts * 450,
          mealsLogged: meals?.length || 0,
          streakDays: 5
        })

        // Get AI insights
        if (workouts && meals) {
          const insight = await analyzeProgress(
            { count: thisWeekWorkouts, avgDuration: 45 },
            { compliance: 85, weightChange: -2 }
          )
          setAiInsight(insight)
        }
      }
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      navigate('/')
    } catch (error) {
      console.error('Error logging out:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-luxury-gold transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Home
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center text-gray-600 hover:text-red-600 transition-colors"
          >
            <LogOut size={20} className="mr-2" />
            Logout
          </button>
        </div>

        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-4xl mb-2">
            Welcome back, {user?.user_metadata?.name || 'Champion'}
          </h1>
          <p className="text-gray-600">Here's your wellness overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-8 h-8 text-luxury-gold" />
              <span className="text-sm text-green-600 font-medium">+12%</span>
            </div>
            <p className="text-3xl font-serif mb-1">{stats.workoutsThisWeek}</p>
            <p className="text-sm text-gray-600">Workouts This Week</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Flame className="w-8 h-8 text-luxury-gold" />
              <span className="text-sm text-green-600 font-medium">+8%</span>
            </div>
            <p className="text-3xl font-serif mb-1">{stats.caloriesBurned}</p>
            <p className="text-sm text-gray-600">Calories Burned</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-8 h-8 text-luxury-gold" />
              <span className="text-sm text-green-600 font-medium">On Track</span>
            </div>
            <p className="text-3xl font-serif mb-1">{stats.mealsLogged}</p>
            <p className="text-sm text-gray-600">Meals Logged</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8 text-luxury-gold" />
              <span className="text-sm text-green-600 font-medium">🔥</span>
            </div>
            <p className="text-3xl font-serif mb-1">{stats.streakDays}</p>
            <p className="text-sm text-gray-600">Day Streak</p>
          </div>
        </div>

        {/* AI Insights */}
        {aiInsight && (
          <div className="luxury-card p-8 mb-12">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-luxury-gold" />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-xl mb-3">AI Progress Insights</h3>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{aiInsight}</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-6">Today's Workout</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-700">Upper Body Strength</span>
                <span className="text-sm text-luxury-gold font-medium">45 min</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-700">Core Training</span>
                <span className="text-sm text-luxury-gold font-medium">15 min</span>
              </div>
            </div>
            <button className="w-full btn-luxury">Start Workout</button>
          </div>

          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-6">Nutrition Plan</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-700">Calories Remaining</span>
                <span className="text-sm text-luxury-gold font-medium">1,450</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-700">Protein Target</span>
                <span className="text-sm text-luxury-gold font-medium">120g</span>
              </div>
            </div>
            <button className="w-full btn-luxury">Log Meal</button>
          </div>
        </div>

        {/* Weekly Progress Chart Placeholder */}
        <div className="luxury-card p-8">
          <h3 className="font-serif text-2xl mb-6">Weekly Progress</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-400">Chart visualization would appear here</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
