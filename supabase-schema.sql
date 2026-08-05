-- LuxeFit Database Schema for Supabase
-- Run this in Supabase SQL Editor to create all tables and policies

-- ============================================
-- TABLES
-- ============================================

-- User profiles table - stores user roles and additional info
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'trainee' CHECK (role IN ('admin', 'coach', 'trainee')),
  full_name TEXT,
  phone TEXT,
  bio TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Workouts table - stores user workout sessions
CREATE TABLE IF NOT EXISTS workouts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  title TEXT NOT NULL,
  duration INTEGER, -- in minutes
  calories_burned INTEGER,
  exercise_type TEXT, -- e.g., 'strength', 'cardio', 'flexibility'
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Meals table - stores user nutrition data
CREATE TABLE IF NOT EXISTS meals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  meal_name TEXT NOT NULL,
  calories INTEGER,
  protein INTEGER, -- in grams
  carbs INTEGER, -- in grams
  fats INTEGER, -- in grams
  meal_type TEXT, -- e.g., 'breakfast', 'lunch', 'dinner', 'snack'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat history table - stores AI assistant conversations
CREATE TABLE IF NOT EXISTS chat_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  message TEXT NOT NULL, -- user's message
  response TEXT NOT NULL, -- AI's response
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Coach-trainee assignments
CREATE TABLE IF NOT EXISTS coach_assignments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  coach_id UUID REFERENCES auth.users NOT NULL,
  trainee_id UUID REFERENCES auth.users NOT NULL,
  assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(coach_id, trainee_id)
);

-- ============================================
-- INDEXES (for better query performance)
-- ============================================

CREATE INDEX IF NOT EXISTS user_profiles_role_idx ON user_profiles(role);
CREATE INDEX IF NOT EXISTS workouts_user_id_idx ON workouts(user_id);
CREATE INDEX IF NOT EXISTS workouts_created_at_idx ON workouts(created_at DESC);
CREATE INDEX IF NOT EXISTS meals_user_id_idx ON meals(user_id);
CREATE INDEX IF NOT EXISTS meals_created_at_idx ON meals(created_at DESC);
CREATE INDEX IF NOT EXISTS chat_history_user_id_idx ON chat_history(user_id);
CREATE INDEX IF NOT EXISTS chat_history_created_at_idx ON chat_history(created_at DESC);
CREATE INDEX IF NOT EXISTS coach_assignments_coach_idx ON coach_assignments(coach_id);
CREATE INDEX IF NOT EXISTS coach_assignments_trainee_idx ON coach_assignments(trainee_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE coach_assignments ENABLE ROW LEVEL SECURITY;

-- ============================================
-- SECURITY POLICIES
-- ============================================

-- User profiles policies
CREATE POLICY "Users can read own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can read all profiles" ON user_profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Coaches can read trainee profiles" ON user_profiles
  FOR SELECT USING (
    role = 'trainee' AND EXISTS (
      SELECT 1 FROM coach_assignments 
      WHERE coach_id = auth.uid() AND trainee_id = user_profiles.id
    )
  );

-- Workouts policies - users can only access their own workouts
CREATE POLICY "Users can read own workouts" ON workouts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workouts" ON workouts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own workouts" ON workouts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own workouts" ON workouts
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Coaches can read assigned trainee workouts" ON workouts
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM coach_assignments 
      WHERE coach_id = auth.uid() AND trainee_id = workouts.user_id
    )
  );

CREATE POLICY "Admins can read all workouts" ON workouts
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Meals policies - users can only access their own meals
CREATE POLICY "Users can read own meals" ON meals
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own meals" ON meals
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own meals" ON meals
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own meals" ON meals
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Coaches can read assigned trainee meals" ON meals
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM coach_assignments 
      WHERE coach_id = auth.uid() AND trainee_id = meals.user_id
    )
  );

CREATE POLICY "Admins can read all meals" ON meals
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Chat history policies - users can only access their own chat history
CREATE POLICY "Users can read own chat history" ON chat_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat history" ON chat_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own chat history" ON chat_history
  FOR DELETE USING (auth.uid() = user_id);

-- Coach assignments policies
CREATE POLICY "Coaches can read own assignments" ON coach_assignments
  FOR SELECT USING (auth.uid() = coach_id);

CREATE POLICY "Trainees can read own assignments" ON coach_assignments
  FOR SELECT USING (auth.uid() = trainee_id);

CREATE POLICY "Admins can manage all assignments" ON coach_assignments
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    'trainee' -- default role
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
  RAISE NOTICE 'LuxeFit database schema created successfully! ✅';
  RAISE NOTICE 'Tables: user_profiles, workouts, meals, chat_history, coach_assignments';
  RAISE NOTICE 'All Row Level Security policies are active.';
  RAISE NOTICE 'User roles: admin, coach, trainee';
END $$;
