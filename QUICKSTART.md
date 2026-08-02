# 🚀 LuxeFit Quick Start (5 Minutes)

Get running in 5 minutes with this streamlined guide.

## Step 1: Install Dependencies (1 min)

```bash
npm install
```

## Step 2: Get API Keys (2 min)

### Supabase (1 min)
1. Go to https://supabase.com → "New Project"
2. Copy: **URL** and **anon key** from Settings → API

### Groq AI (1 min)
1. Go to https://console.groq.com → "API Keys"
2. Create new key → Copy it

## Step 3: Setup Environment (30 sec)

Create `.env` file:

```bash
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
VITE_GROQ_API_KEY=gsk_...
VITE_APP_NAME=LuxeFit
```

## Step 4: Create Database Tables (1 min)

In Supabase dashboard → SQL Editor → New Query → Paste:

```sql
CREATE TABLE workouts (id UUID DEFAULT gen_random_uuid() PRIMARY KEY, user_id UUID REFERENCES auth.users NOT NULL, title TEXT NOT NULL, duration INTEGER, calories_burned INTEGER, exercise_type TEXT, notes TEXT, created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW());

CREATE TABLE meals (id UUID DEFAULT gen_random_uuid() PRIMARY KEY, user_id UUID REFERENCES auth.users NOT NULL, meal_name TEXT NOT NULL, calories INTEGER, protein INTEGER, carbs INTEGER, fats INTEGER, meal_type TEXT, created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW());

CREATE TABLE chat_history (id UUID DEFAULT gen_random_uuid() PRIMARY KEY, user_id UUID REFERENCES auth.users NOT NULL, message TEXT NOT NULL, response TEXT NOT NULL, created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW());

ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access own workouts" ON workouts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can access own meals" ON meals FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can access own chat" ON chat_history FOR ALL USING (auth.uid() = user_id);
```

Click **RUN** ✓

## Step 5: Start! (30 sec)

```bash
npm run dev
```

Open http://localhost:3000 🎉

## Test Features

1. **AI Chat**: Click chat button (bottom right) → Ask "Create a workout plan"
2. **Dashboard**: Click "Dashboard" in navbar
3. **Browse**: Explore programs and features

## Troubleshooting

❌ **"Module not found"** → Run `npm install` again  
❌ **"Invalid API key"** → Check `.env` file (no spaces around `=`)  
❌ **"Supabase error"** → Verify URL and key are correct  
❌ **Port in use** → Change port in `vite.config.js` to 3001

## Next Steps

- ✅ Customize colors in `tailwind.config.js`
- ✅ Add authentication UI
- ✅ Build workout logging forms
- ✅ Deploy to Vercel/Netlify

**Need help?** Check SETUP.md for detailed guide.
