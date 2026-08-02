# LuxeFit Project Structure

Complete overview of the project architecture and file organization.

## 📁 Directory Structure

```
luxefit-wellness/
├── src/
│   ├── components/           # React components
│   │   ├── AIAssistant.jsx   # Groq-powered chat interface
│   │   ├── Dashboard.jsx     # User progress dashboard
│   │   ├── Features.jsx      # Platform features section
│   │   ├── Footer.jsx        # Site footer
│   │   ├── Hero.jsx          # LV-inspired hero section
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Programs.jsx      # Fitness programs showcase
│   │   └── Testimonials.jsx  # Customer reviews
│   │
│   ├── lib/                  # Utility libraries
│   │   ├── groq.js          # Groq AI integration
│   │   └── supabase.js      # Supabase client & functions
│   │
│   ├── App.jsx              # Main app component & routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles & Tailwind
│
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind theme config
├── postcss.config.js       # PostCSS config
├── .env.example            # Environment template
├── .gitignore              # Git ignore rules
│
├── README.md               # Project overview
├── SETUP.md                # Detailed setup guide
├── QUICKSTART.md           # 5-minute quick start
├── PROJECT_STRUCTURE.md    # This file
└── supabase-schema.sql     # Database schema
```

## 🎯 Component Responsibilities

### Core Layout Components

**Navbar.jsx**
- Site navigation with Louis Vuitton aesthetic
- Search functionality
- User menu and dashboard access
- Responsive mobile menu

**Hero.jsx**
- Louis Vuitton-inspired hero section
- Category pill navigation
- Premium program showcase cards
- Filter system with elegant UI
- Call-to-action buttons

**Footer.jsx**
- Site footer with links
- Social media integration
- Newsletter subscription
- Company information

### Feature Components

**Features.jsx**
- Platform benefits showcase
- 4-column feature grid
- Statistics display
- Icon integration with Lucide React

**Programs.jsx**
- Curated fitness program cards
- Hover animations
- Program details (duration, level)
- CTA buttons for enrollment

**Testimonials.jsx**
- Customer review cards
- 5-star rating display
- Customer avatars and roles
- Social proof section

### Interactive Components

**AIAssistant.jsx**
- Fixed chat button (bottom right)
- Expandable chat window
- Message history with Supabase
- Real-time AI responses via Groq
- Loading states and animations
- Auto-scroll to latest message

**Dashboard.jsx**
- User statistics grid
- AI progress insights
- Workout and meal quick actions
- Weekly progress visualization
- Real-time data from Supabase

## 🔧 Library Integrations

### Supabase (`src/lib/supabase.js`)

**Authentication**
- `signUp(email, password, metadata)` - Register new user
- `signIn(email, password)` - User login
- `signOut()` - User logout
- `getCurrentUser()` - Get current session

**Workout Tracking**
- `saveWorkout(userId, workoutData)` - Log workout
- `getUserWorkouts(userId)` - Fetch user's workouts

**Nutrition Tracking**
- `saveMeal(userId, mealData)` - Log meal
- `getUserMeals(userId)` - Fetch user's meals

**Chat History**
- `saveChatMessage(userId, message, response)` - Save conversation
- `getChatHistory(userId)` - Fetch chat history

### Groq AI (`src/lib/groq.js`)

**Core Chat**
- `getChatResponse(userMessage, context)` - General AI chat
- Uses Llama 3 8B model
- Personalized fitness coaching personality

**Specialized Generators**
- `generateWorkoutPlan(userProfile)` - Create custom workout
- `generateMealPlan(userProfile)` - Create nutrition plan
- `analyzeProgress(workoutData, nutritionData)` - AI insights

## 🎨 Design System

### Color Palette (`tailwind.config.js`)

```javascript
luxury: {
  gold: '#D4AF37',    // Accent, CTAs, highlights
  cream: '#F5F5DC',   // Background, subtle sections
  brown: '#8B7355',   // Secondary actions, hover states
  dark: '#1a1a1a',    // Primary text, nav background
}
```

### Typography

- **Serif**: Playfair Display - Headers, luxury feel
- **Sans**: Inter - Body text, UI elements

### Custom Classes (`src/index.css`)

- `.luxury-gradient` - Premium background gradient
- `.gold-gradient` - Gold color gradient
- `.text-gradient` - Gradient text effect
- `.luxury-card` - Premium card styling
- `.btn-luxury` - Primary button style
- `.btn-luxury-outline` - Secondary button style

## 🔐 Security Features

### Row Level Security (RLS)
All Supabase tables have RLS enabled:
- Users can only access their own data
- Automatic user_id validation
- Prevents data leakage between users

### Environment Variables
Sensitive keys stored in `.env`:
- Supabase credentials
- Groq API key
- Never committed to git

### API Security Notes
⚠️ **Production Warning**: Groq SDK uses `dangerouslyAllowBrowser: true` for development. In production:
1. Create backend API proxy
2. Move API calls to server-side
3. Never expose API keys in frontend

## 📊 Data Flow

### User Workout Flow
```
User Dashboard → Click "Start Workout"
    ↓
Complete Workout
    ↓
saveWorkout() → Supabase
    ↓
Dashboard Updates → New Stats
```

### AI Chat Flow
```
User Types Message → AIAssistant
    ↓
getChatResponse() → Groq API
    ↓
Save to Supabase → chat_history
    ↓
Display Response → Update UI
```

### Dashboard Load Flow
```
Dashboard Mounts
    ↓
getCurrentUser() → Get auth state
    ↓
Parallel Fetch:
- getUserWorkouts()
- getUserMeals()
    ↓
Calculate Stats → Display
    ↓
analyzeProgress() → AI Insights
```

## 🚀 Performance Optimizations

- **Code Splitting**: React Router lazy loading ready
- **Image Optimization**: SVG icons (Lucide React)
- **CSS**: Tailwind purges unused styles in production
- **Vite**: Fast HMR and optimized builds

## 🔄 State Management

Currently using **React useState & useEffect**:
- Local component state
- No global state library (lightweight approach)

For scaling, consider:
- Zustand for global state
- React Query for server state
- Context API for theme/auth

## 📦 Build Process

### Development
```bash
npm run dev
# Vite dev server with HMR
# Port: 3000
```

### Production Build
```bash
npm run build
# Output: dist/
# Optimized, minified, tree-shaken
```

### Preview Production
```bash
npm run preview
# Test production build locally
```

## 🧪 Testing Strategy (Future)

Recommended additions:
- **Vitest**: Unit/component tests
- **Playwright**: E2E testing
- **MSW**: API mocking
- **Testing Library**: React component testing

## 📝 Code Conventions

### Naming
- Components: PascalCase (`AIAssistant.jsx`)
- Functions: camelCase (`getUserWorkouts`)
- Constants: UPPER_SNAKE_CASE
- CSS Classes: kebab-case (`luxury-gradient`)

### File Structure
- One component per file
- Co-locate related utilities
- Separate lib/ for integrations

### Comments
- JSDoc for complex functions
- Inline comments for business logic
- No comments for obvious code

## 🎯 Future Enhancements

### Phase 1 - Authentication UI
- Sign up modal
- Login form
- Password reset
- Email verification

### Phase 2 - Workout Logging
- Exercise library
- Workout builder
- Timer functionality
- Progress photos

### Phase 3 - Nutrition Features
- Meal planner
- Recipe database
- Macro calculator
- Food search API

### Phase 4 - Analytics
- Chart.js integration
- Progress graphs
- Body measurements
- Goal tracking

### Phase 5 - Social Features
- User profiles
- Follow system
- Workout sharing
- Community challenges

## 📚 Learning Resources

- **React**: https://react.dev
- **Tailwind**: https://tailwindcss.com
- **Supabase**: https://supabase.com/docs
- **Groq AI**: https://console.groq.com/docs
- **Vite**: https://vitejs.dev

## 🤝 Contributing Guidelines

1. Fork the repository
2. Create feature branch
3. Follow existing code style
4. Write descriptive commits
5. Test thoroughly
6. Submit pull request

## 📄 License

MIT License - Free for personal and commercial use
