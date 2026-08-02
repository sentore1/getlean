# LuxeFit - Premium Fitness & Wellness Platform

A luxury fitness and healthy lifestyle website featuring AI-powered coaching, personalized programs, and real-time progress tracking. Built with React, Supabase, and Groq AI.

## ✨ Features

- **Louis Vuitton-Inspired Hero Section** - Elegant, luxury design with premium aesthetics
- **AI-Powered Chatbot** - 24/7 wellness assistant powered by Groq AI (Llama 3)
- **Personalized Dashboard** - Track workouts, nutrition, and progress
- **Supabase Backend** - Secure authentication and data management
- **Premium Programs** - Curated fitness and wellness plans
- **Progress Analytics** - AI-driven insights and recommendations
- **Responsive Design** - Beautiful on all devices

## 🚀 Technologies

- **Frontend**: React 18, Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **AI**: Groq AI SDK (Llama 3 8B)
- **Styling**: Tailwind CSS with custom luxury theme
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- Groq AI API key

### Step 1: Clone and Install Dependencies

```bash
npm install
```

### Step 2: Set Up Supabase

1. Go to [Supabase](https://supabase.com) and create a new project
2. In the SQL Editor, run these commands to create tables:

```sql
-- Create workouts table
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

-- Create meals table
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

-- Create chat_history table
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

-- Create policies
CREATE POLICY "Users can read own workouts" ON workouts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workouts" ON workouts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own meals" ON meals
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own meals" ON meals
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own chat history" ON chat_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat history" ON chat_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

3. Copy your project URL and anon key from Settings > API

### Step 3: Set Up Groq AI

1. Go to [Groq Console](https://console.groq.com)
2. Sign up/login and create an API key
3. Copy your API key

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GROQ_API_KEY=your_groq_api_key
VITE_APP_NAME=LuxeFit
```

### Step 5: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Design Features

### Hero Section
- Louis Vuitton-inspired luxury design
- Elegant category navigation
- Premium product showcase with hover effects
- Decorative pattern overlays
- Responsive filter system

### AI Chatbot
- Fixed position chat button
- Smooth animations and transitions
- Message history with Supabase
- Real-time AI responses via Groq
- Context-aware fitness coaching

### Dashboard
- Real-time statistics
- AI progress insights
- Workout and meal tracking
- Weekly progress visualization
- Quick action cards

## 🔑 Key Components

- `Hero.jsx` - Louis Vuitton-style hero section
- `AIAssistant.jsx` - Groq-powered chat interface
- `Dashboard.jsx` - User progress dashboard
- `Features.jsx` - Platform features showcase
- `Programs.jsx` - Curated fitness programs
- `Testimonials.jsx` - Customer reviews

## 📱 Usage

1. **Homepage**: Explore programs and features
2. **AI Chat**: Click the chat button to get personalized advice
3. **Dashboard**: Click "Dashboard" in navbar to view your progress
4. **Sign Up**: Create an account to save your data

## 🛠️ Customization

### Colors
Edit `tailwind.config.js` to change the luxury theme:

```javascript
colors: {
  luxury: {
    gold: '#D4AF37',
    cream: '#F5F5DC',
    brown: '#8B7355',
    dark: '#1a1a1a',
  }
}
```

### Fonts
Current fonts: Playfair Display (serif) and Inter (sans-serif)
Modify in `src/index.css`

### AI Personality
Edit the system prompt in `src/lib/groq.js`

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

## 🔒 Security Notes

- Never commit `.env` file to version control
- Use environment variables for all API keys
- Enable Row Level Security on Supabase tables
- In production, proxy Groq API calls through a backend

## 📝 License

MIT License - feel free to use for your projects!

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

## 📧 Support

For questions or support, reach out through the AI chatbot or contact us.

---

Built with ❤️ using React, Supabase, and Groq AI
