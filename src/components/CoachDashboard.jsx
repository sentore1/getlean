import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, TrendingUp, CheckCircle, Calendar, ArrowLeft, LogOut, Dumbbell, MessageSquare } from 'lucide-react'
import { supabase } from '../lib/supabase'

const CoachDashboard = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({
    totalTrainees: 0,
    activeTrainees: 0,
    totalWorkouts: 0,
    avgCompletion: 0
  })
  const [trainees, setTrainees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCoachData()
  }, [])

  const loadCoachData = async () => {
    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      // Get assigned trainees
      const { data: assignments, error: assignError } = await supabase
        .from('coach_assignments')
        .select(`
          trainee_id,
          assigned_at,
          trainee:trainee_id (
            id,
            full_name,
            avatar_url
          )
        `)
        .eq('coach_id', currentUser.id)

      if (assignError) throw assignError

      // Get workouts for assigned trainees
      const traineeIds = assignments?.map(a => a.trainee_id) || []
      let totalWorkouts = 0

      if (traineeIds.length > 0) {
        const { count } = await supabase
          .from('workouts')
          .select('*', { count: 'exact', head: true })
          .in('user_id', traineeIds)
        
        totalWorkouts = count || 0
      }

      setStats({
        totalTrainees: traineeIds.length,
        activeTrainees: traineeIds.length,
        totalWorkouts: totalWorkouts,
        avgCompletion: 85
      })

      // Format trainees with recent workout info
      const traineesWithWorkouts = await Promise.all(
        (assignments || []).map(async (assignment) => {
          const { data: workouts } = await supabase
            .from('workouts')
            .select('*')
            .eq('user_id', assignment.trainee_id)
            .order('created_at', { ascending: false })
            .limit(1)

          return {
            id: assignment.trainee_id,
            name: assignment.trainee?.full_name || 'No name',
            lastWorkout: workouts?.[0]?.created_at || null,
            workoutCount: workouts?.length || 0
          }
        })
      )

      setTrainees(traineesWithWorkouts)
    } catch (error) {
      console.error('Error loading coach data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading coach dashboard...</p>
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
            Welcome Coach, {user?.user_metadata?.full_name || 'Coach'}
          </h1>
          <p className="text-gray-600">Manage your trainees and track their progress</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.totalTrainees}</p>
            <p className="text-sm text-gray-600">Total Trainees</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.activeTrainees}</p>
            <p className="text-sm text-gray-600">Active This Week</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Dumbbell className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.totalWorkouts}</p>
            <p className="text-sm text-gray-600">Total Workouts</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.avgCompletion}%</p>
            <p className="text-sm text-gray-600">Avg Completion</p>
          </div>
        </div>

        {/* Trainees List */}
        <div className="luxury-card p-8 mb-12">
          <h3 className="font-serif text-2xl mb-6">Your Trainees</h3>
          {trainees.length > 0 ? (
            <div className="space-y-4">
              {trainees.map((trainee) => (
                <div key={trainee.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-luxury-gold/20 flex items-center justify-center">
                      <Users className="w-6 h-6 text-luxury-gold" />
                    </div>
                    <div>
                      <p className="font-medium">{trainee.name}</p>
                      <p className="text-sm text-gray-600">
                        Last workout: {trainee.lastWorkout 
                          ? new Date(trainee.lastWorkout).toLocaleDateString()
                          : 'No workouts yet'}
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold/90 transition-colors">
                    View Progress
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No trainees assigned yet</p>
              <p className="text-sm text-gray-500 mt-2">Contact admin to get trainees assigned</p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-6">Create Workout Plan</h3>
            <p className="text-gray-600 mb-6">Design custom workout plans for your trainees</p>
            <button className="w-full btn-luxury">
              <Calendar className="w-5 h-5 mr-2" />
              Create Plan
            </button>
          </div>

          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-6">Send Message</h3>
            <p className="text-gray-600 mb-6">Communicate with your trainees</p>
            <button className="w-full btn-luxury">
              <MessageSquare className="w-5 h-5 mr-2" />
              New Message
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoachDashboard
