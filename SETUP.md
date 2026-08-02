# LuxeFit Setup Guide

Complete step-by-step guide to get your luxury fitness platform running.

## Prerequisites Checklist

- [ ] Node.js 18 or higher installed
- [ ] npm or yarn package manager
- [ ] Supabase account (free tier works)
- [ ] Groq AI account (free tier available)

## Step-by-Step Setup

### 1. Install Dependencies

Open terminal in the project directory and run:

```bash
npm install
```

This installs all required packages including:
- React and React DOM
- Supabase client
- Groq AI SDK
- Tailwind CSS
- Lucide React icons
- React Router

### 2. Supabase Configuration

#### 2.1 Create Supabase Project

1. Visit https://supabase.com
2. Click "Start your project"
3. Sign in with GitHub
4. Click "New Project"
5. Enter project details:
   - Name: `luxefit-wellness`
   - Database Password: (save this securely)
   - Region: Choose closest to you
6. Click "Create new project" and wait 2-3 minutes

#### 2.2 Create Database Tables

1. In your Supabase dashboard, click "SQL Editor"
2. Click "New query"
3. Copy and paste the SQL from below
4. Click "Run"

```sql
-- Workouts table
CREATE TABLE workouts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  title TEXT NOT NULL,
  duration INTEGER,
  calories_burned INTEGER,
  exercise_type TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Meals table
CREATE TABLE meals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  meal_name TEXT NOT NULL,
  calories INTEGER,
  protein INTEGER,
  carbs INTEGER,
  fats INTEGER,
  meal_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat history table
CREATE TABLE chat_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  message TEXT NOT NULL,
  response TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;

-- Workouts policies
CREATE POLICY "Users can read own workouts" ON workouts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workouts" ON workouts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own workouts" ON workouts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own workouts" ON workouts
  FOR DELETE USING (auth.uid() = user_id);

-- Meals policies
CREATE POLICY "Users can read own meals" ON meals
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own meals" ON meals
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own meals" ON meals
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own meals" ON meals
  FOR DELETE USING (auth.uid() = user_id);

-- Chat history policies
CREATE POLICY "Users can read own chat history" ON chat_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat history" ON chat_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

#### 2.3 Get API Credentials

1. Click "Settings" (gear icon) in sidebar
2. Click "API"
3. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (long string)

### 3. Groq AI Configuration

#### 3.1 Create Groq Account

1. Visit https://console.groq.com
2. Click "Sign Up" or "Login"
3. Sign in with Google/GitHub

#### 3.2 Generate API Key

1. In Groq Console, click "API Keys"
2. Click "Create API Key"
3. Name it: `luxefit-dev`
4. Click "Create"
5. Copy the API key (starts with `gsk_...`)
6. ⚠️ Save it now - you can't view it again!

### 4. Environment Variables Setup

1. In your project root, copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

2. Open `.env` in your editor
3. Fill in your credentials:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJI...your-key
VITE_GROQ_API_KEY=gsk_...your-groq-key
VITE_APP_NAME=LuxeFit
```

### 5. Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

Open http://localhost:3000 in your browser!

## Testing the Features

### Test AI Chatbot

1. Click the chat button (bottom right)
2. Type: "Create a workout plan for beginners"
3. You should get an AI response

### Test Dashboard (Optional - requires auth)

1. Click "Dashboard" in navbar
2. You'll see demo data
3. To use real auth, implement sign-up form

## Troubleshooting

### Issue: "Module not found"
**Solution**: Run `npm install` again

### Issue: "Invalid API key"
**Solution**: Check your `.env` file formatting - no spaces around `=`

### Issue: "Failed to fetch from Supabase"
**Solution**: 
- Verify your Supabase URL and key
- Check if tables were created in SQL Editor > "Tables" view

### Issue: "Groq API error"
**Solution**:
- Verify API key is correct
- Check you have credits/quota available at console.groq.com

### Issue: Port 3000 already in use
**Solution**: Change port in `vite.config.js`:
```javascript
server: {
  port: 3001,
  open: true
}
```

## Next Steps

1. **Customize Design**: Edit colors in `tailwind.config.js`
2. **Add Authentication**: Implement sign-up/login forms
3. **Create Workout Forms**: Build forms to log workouts
4. **Add Charts**: Install chart library for progress visualization
5. **Deploy**: Deploy to Vercel or Netlify

## Resources

- [React Documentation](https://react.dev)
- [Supabase Docs](https://supabase.com/docs)
- [Groq AI Docs](https://console.groq.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Support

If you encounter issues:
1. Check the console for error messages (F12 in browser)
2. Review this guide carefully
3. Check that all environment variables are set correctly
4. Verify API keys are active and have quota

Happy coding! 🚀
