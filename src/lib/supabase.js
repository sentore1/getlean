import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// User Authentication
export const signUp = async (email, password, metadata) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata
    }
  })
  return { data, error }
}

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { data, error }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export const getUserProfile = async (userId) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single()
  return { data, error }
}

export const updateUserRole = async (userId, role) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .update({ role })
    .eq('id', userId)
  return { data, error }
}

// Workout Tracking
export const saveWorkout = async (userId, workoutData) => {
  const { data, error } = await supabase
    .from('workouts')
    .insert([
      {
        user_id: userId,
        ...workoutData
      }
    ])
  return { data, error }
}

export const getUserWorkouts = async (userId) => {
  const { data, error } = await supabase
    .from('workouts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return { data, error }
}

// Nutrition Tracking
export const saveMeal = async (userId, mealData) => {
  const { data, error } = await supabase
    .from('meals')
    .insert([
      {
        user_id: userId,
        ...mealData
      }
    ])
  return { data, error }
}

export const getUserMeals = async (userId) => {
  const { data, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return { data, error }
}

// AI Chat History
export const saveChatMessage = async (userId, message, response) => {
  const { data, error } = await supabase
    .from('chat_history')
    .insert([
      {
        user_id: userId,
        message,
        response,
        created_at: new Date().toISOString()
      }
    ])
  return { data, error }
}

export const getChatHistory = async (userId) => {
  const { data, error } = await supabase
    .from('chat_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: true })
  return { data, error }
}
