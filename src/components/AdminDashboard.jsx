import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, TrendingUp, Award, Settings, ArrowLeft, LogOut, UserPlus, Dumbbell, Calendar } from 'lucide-react'
import { supabase } from '../lib/supabase'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCoaches: 0,
    totalTrainees: 0,
    totalWorkouts: 0,
    activeUsers: 0
  })
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAdminData()
  }, [])

  const loadAdminData = async () => {
    try {
      // Get all user profiles
      const { data: profiles, error: profilesError } = await supabase
        .from('user_profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (profilesError) throw profilesError

      // Get all workouts count
      const { count: workoutsCount } = await supabase
        .from('workouts')
        .select('*', { count: 'exact', head: true })

      const coaches = profiles?.filter(p => p.role === 'coach').length || 0
      const trainees = profiles?.filter(p => p.role === 'trainee').length || 0

      setStats({
        totalUsers: profiles?.length || 0,
        totalCoaches: coaches,
        totalTrainees: trainees,
        totalWorkouts: workoutsCount || 0,
        activeUsers: profiles?.length || 0
      })

      setUsers(profiles || [])
    } catch (error) {
      console.error('Error loading admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  const handleRoleChange = async (userId, newRole) => {
    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({ role: newRole })
        .eq('id', userId)

      if (error) throw error
      
      // Refresh data
      await loadAdminData()
    } catch (error) {
      console.error('Error updating role:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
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
          <div className="flex items-center space-x-3 mb-2">
            <Settings className="w-8 h-8 text-luxury-gold" />
            <h1 className="font-serif text-4xl">Admin Dashboard</h1>
          </div>
          <p className="text-gray-600">Manage users, coaches, and system settings</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.totalUsers}</p>
            <p className="text-sm text-gray-600">Total Users</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.totalCoaches}</p>
            <p className="text-sm text-gray-600">Coaches</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <UserPlus className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.totalTrainees}</p>
            <p className="text-sm text-gray-600">Trainees</p>
          </div>

          <div className="luxury-card p-6">
            <div className="flex items-center justify-between mb-4">
              <Dumbbell className="w-8 h-8 text-luxury-gold" />
            </div>
            <p className="text-3xl font-serif mb-1">{stats.totalWorkouts}</p>
            <p className="text-sm text-gray-600">Total Workouts</p>
          </div>
        </div>

        {/* User Management */}
        <div className="luxury-card p-8 mb-12">
          <h3 className="font-serif text-2xl mb-6">User Management</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Role</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Joined</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{user.full_name || 'No name'}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === 'admin' ? 'bg-red-100 text-red-700' :
                        user.role === 'coach' ? 'bg-blue-100 text-blue-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                        className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-luxury-gold"
                      >
                        <option value="trainee">Trainee</option>
                        <option value="coach">Coach</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-6">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <p className="font-medium">New User Registrations</p>
                  <p className="text-sm text-gray-600">Last 7 days</p>
                </div>
                <span className="text-luxury-gold font-semibold">{stats.totalUsers}</span>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <p className="font-medium">Total Workouts Logged</p>
                  <p className="text-sm text-gray-600">All time</p>
                </div>
                <span className="text-luxury-gold font-semibold">{stats.totalWorkouts}</span>
              </div>
            </div>
          </div>

          <div className="luxury-card p-8">
            <h3 className="font-serif text-2xl mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-luxury justify-center">
                Export User Data
              </button>
              <button className="w-full px-6 py-3 border-2 border-luxury-gold text-luxury-gold rounded-lg hover:bg-luxury-gold hover:text-white transition-colors">
                View System Logs
              </button>
              <button className="w-full px-6 py-3 border-2 border-luxury-gold text-luxury-gold rounded-lg hover:bg-luxury-gold hover:text-white transition-colors">
                Manage Subscriptions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
