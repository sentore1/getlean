-- ============================================
-- MIGRATION: Add Role-Based Dashboard Support
-- Run this in Supabase SQL Editor to add roles to existing database
-- ============================================

-- 1. Create user_profiles table for roles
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

-- 2. Create coach_assignments table
CREATE TABLE IF NOT EXISTS coach_assignments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  coach_id UUID REFERENCES auth.users NOT NULL,
  trainee_id UUID REFERENCES auth.users NOT NULL,
  assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(coach_id, trainee_id)
);

-- 3. Add indexes for better performance
CREATE INDEX IF NOT EXISTS user_profiles_role_idx ON user_profiles(role);
CREATE INDEX IF NOT EXISTS coach_assignments_coach_idx ON coach_assignments(coach_id);
CREATE INDEX IF NOT EXISTS coach_assignments_trainee_idx ON coach_assignments(trainee_id);

-- 4. Enable RLS on new tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE coach_assignments ENABLE ROW LEVEL SECURITY;

-- 5. User profiles policies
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

CREATE POLICY "Admins can update all profiles" ON user_profiles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- 6. Additional policies for existing tables (coaches can view trainee data)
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

-- 7. Coach assignments policies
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

-- 8. Create function to automatically create user profile on signup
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

-- 9. Create trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 10. Create profiles for existing users (if any)
INSERT INTO user_profiles (id, full_name, role)
SELECT 
  id,
  COALESCE(raw_user_meta_data->>'full_name', email) as full_name,
  'trainee' as role
FROM auth.users
WHERE NOT EXISTS (
  SELECT 1 FROM user_profiles WHERE user_profiles.id = auth.users.id
);

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
  RAISE NOTICE '✅ Migration completed successfully!';
  RAISE NOTICE 'New tables: user_profiles, coach_assignments';
  RAISE NOTICE 'All existing users have been assigned trainee role';
  RAISE NOTICE '';
  RAISE NOTICE 'Next steps:';
  RAISE NOTICE '1. Set your first admin user with:';
  RAISE NOTICE '   UPDATE user_profiles SET role = ''admin'' WHERE id = ''your-user-id'';';
  RAISE NOTICE '';
  RAISE NOTICE '2. Find your user ID with:';
  RAISE NOTICE '   SELECT id, email FROM auth.users;';
END $$;
