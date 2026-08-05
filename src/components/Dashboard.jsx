import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import AdminDashboard from './AdminDashboard'
import CoachDashboard from './CoachDashboard'
import TraineeDashboard from './TraineeDashboard'

const Dashboard = () => {
  const navigate = useNavigate()
  const [userRole, setUserRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUserRole()
  }, [])

  const checkUserRole = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        navigate('/signin')
        return
      }

      // Get user profile with role
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (error) {
        console.error('Error fetching user role:', error)
        // Default to trainee if profile doesn't exist
        setUserRole('trainee')
      } else {
        setUserRole(profile?.role || 'trainee')
      }
    } catch (error) {
      console.error('Error checking user role:', error)
      setUserRole('trainee')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  // Route to appropriate dashboard based on role
  switch (userRole) {
    case 'admin':
      return <AdminDashboard />
    case 'coach':
      return <CoachDashboard />
    case 'trainee':
    default:
      return <TraineeDashboard />
  }
}

export default Dashboard
