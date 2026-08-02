# 🌟 LuxeFit Features Guide

Complete guide to all features and how to use them.

## 🎨 Design Features

### Louis Vuitton-Inspired Hero Section

**Location**: Home page, top section

**Features**:
- Luxury typography with Playfair Display font
- Category pill navigation (Premium Programs, Elite Training, etc.)
- Featured program showcase cards
- Elegant filter system
- Premium gradient backgrounds
- Decorative pattern overlays

**How to Experience**:
1. Load the homepage
2. Notice the elegant "Elevate Your Wellness" heading
3. Click different category pills to see active states
4. Observe the premium showcase cards with hover effects
5. Check the "Starting from $49/month" pricing display

**Customization**:
- Edit `src/components/Hero.jsx`
- Change categories in the `categories` array
- Modify showcase card content
- Adjust pricing and CTA text

---

### AI-Powered Chatbot

**Location**: Fixed button (bottom right corner of screen)

**Powered By**: Groq AI with Llama 3 8B model

**Features**:
- 24/7 availability
- Context-aware responses
- Personalized fitness coaching
- Conversation history (saved to Supabase)
- Real-time responses
- Smooth animations

**How to Use**:
1. Click the chat bubble icon (bottom right)
2. Chat window expands elegantly
3. Type your question (examples below)
4. Press Enter or click Send
5. Watch AI generate response in real-time
6. Scroll through conversation history
7. Click X to close chat

**Example Prompts**:
- "Create a beginner workout plan for me"
- "What should I eat to gain muscle?"
- "Design a 4-week training program"
- "How many calories should I eat?"
- "What's the best time to workout?"
- "How do I improve my squat form?"

**Technical Details**:
- File: `src/components/AIAssistant.jsx`
- Integration: `src/lib/groq.js`
- Model: llama3-8b-8192
- Max tokens: 1024
- Temperature: 0.7

**Customization**:
- Edit system prompt in `src/lib/groq.js`
- Change personality/coaching style
- Adjust response length (max_tokens)
- Modify temperature for creativity

---

### Premium Dashboard

**Location**: Click "Dashboard" in navbar

**Features**:
- Real-time statistics (4 stat cards)
- AI progress insights
- Workout quick actions
- Nutrition quick actions
- Weekly progress visualization
- Personalized greeting

**Stat Cards Display**:
1. **Workouts This Week**: Count of completed workouts
2. **Calories Burned**: Total from all workouts
3. **Meals Logged**: Nutrition tracking count
4. **Day Streak**: Consecutive active days

**AI Insights Section**:
- Powered by Groq AI
- Analyzes your progress data
- Provides actionable recommendations
- Updates based on your activity

**Quick Actions**:
- **Today's Workout**: View and start planned exercises
- **Nutrition Plan**: Track meals and calories
- Both with "Start" buttons

**Data Source**: Supabase database
- Queries `workouts` table
- Queries `meals` table
- Calculates real-time statistics

**How to Use**:
1. Click "Dashboard" in top navigation
2. View your statistics at a glance
3. Read AI insights for guidance
4. Click "Start Workout" or "Log Meal"
5. Track your weekly progress

**Customization**:
- File: `src/components/Dashboard.jsx`
- Add more stat cards
- Customize quick actions
- Integrate chart libraries (Chart.js, Recharts)

---

### Curated Programs Section

**Location**: Home page, after Features section

**Features**:
- 4 premium program cards
- Hover animations
- Icon integration
- Duration and level display
- Luxury card styling
- CTA buttons

**Programs Included**:

1. **Elite Strength**
   - Build lean muscle
   - AI-optimized progressive overload
   - 12 weeks duration
   - Intermediate level

2. **Premium Nutrition**
   - Personalized meal plans
   - Macro tracking
   - Ongoing program
   - All levels

3. **Wellness Mastery**
   - Holistic mind-body approach
   - 8 weeks duration
   - Beginner friendly

4. **Body Transformation**
   - Complete recomposition
   - AI coaching included
   - 16 weeks duration
   - Advanced level

**How to Customize**:
- File: `src/components/Programs.jsx`
- Edit `programs` array
- Change icons (Lucide React)
- Modify descriptions
- Adjust duration/levels
- Add more programs

---

### Features Showcase

**Location**: Home page, after Hero section

**Display**: 4-column grid on desktop

**Features Highlighted**:

1. **AI-Powered Coaching**
   - Icon: Brain
   - Groq AI analysis
   - Real-time adaptation
   - Optimal results

2. **Personalized Plans**
   - Icon: Target
   - Custom workouts
   - Nutrition guidance
   - Lifestyle integration

3. **Progress Tracking**
   - Icon: Trending Up
   - Supabase analytics
   - Comprehensive monitoring
   - Journey insights

4. **Premium Experience**
   - Icon: Sparkles
   - Luxury interface
   - Exclusive features
   - Excellence focused

**Statistics Row**:
- 10K+ Active Members
- 98% Success Rate
- 50+ Expert Coaches
- 24/7 AI Support

**Customization**:
- File: `src/components/Features.jsx`
- Edit `features` array
- Change statistics
- Modify icons
- Update descriptions

---

### Customer Testimonials

**Location**: Home page, before Footer

**Display**: 3-column grid on desktop

**Features**:
- 5-star ratings
- Customer avatars (initials)
- Names and roles
- Quoted feedback
- Luxury card styling

**Testimonials Included**:

1. **Alexandra Chen** - CEO & Fitness Enthusiast
   - 5 stars
   - Praises AI coaching and schedule adaptation

2. **Marcus Rodriguez** - Professional Athlete
   - 5 stars
   - Highlights technology quality

3. **Sophie Laurent** - Wellness Advocate
   - 5 stars
   - Loves luxury experience and nutrition plans

**How to Add More**:
- File: `src/components/Testimonials.jsx`
- Edit `testimonials` array
- Add name, role, content, rating
- Can include profile images

---

### Luxury Navigation

**Location**: Fixed at top of all pages

**Features**:
- Louis Vuitton-inspired design
- Search functionality
- Category menu
- Dashboard access
- User menu icon
- Wishlist/favorites icon
- Responsive mobile menu

**Desktop Navigation Items**:
- View All
- Workouts
- Nutrition
- Wellness
- Coaching
- Community

**Mobile Features**:
- Hamburger menu button
- Collapsible navigation
- Touch-friendly targets

**Customization**:
- File: `src/components/Navbar.jsx`
- Edit navigation links
- Change logo text ("LUXEFIT")
- Modify menu items

---

### Professional Footer

**Location**: Bottom of all pages

**Features**:
- 4-column layout
- Brand section
- Program links
- Company links
- Social media icons
- Newsletter mention
- Legal links

**Social Media Icons**:
- Instagram
- Facebook
- Twitter
- YouTube

**Sections**:
1. **Brand**: Logo and description
2. **Programs**: Links to all programs
3. **Company**: About, coaches, contact
4. **Connect**: Social media and newsletter

**Customization**:
- File: `src/components/Footer.jsx`
- Add real social media links
- Update company information
- Modify link structure

---

## 🔌 Backend Features (Supabase)

### User Authentication

**Functions Available** (`src/lib/supabase.js`):

```javascript
// Sign up new user
signUp(email, password, metadata)

// Sign in existing user
signIn(email, password)

// Sign out current user
signOut()

// Get current user
getCurrentUser()
```

**How to Implement**:
1. Create sign-up form
2. Call `signUp()` on form submit
3. Handle success/error responses
4. Redirect to dashboard

**Data Storage**:
- Users stored in `auth.users` table (Supabase managed)
- Additional metadata can be added
- Session handled automatically

---

### Workout Tracking

**Functions Available**:

```javascript
// Save a workout
saveWorkout(userId, workoutData)
// workoutData = { title, duration, calories_burned, exercise_type, notes }

// Get user's workouts
getUserWorkouts(userId)
```

**Example Usage**:
```javascript
const workout = {
  title: "Upper Body Strength",
  duration: 45,
  calories_burned: 350,
  exercise_type: "strength",
  notes: "Great session, felt strong"
}

await saveWorkout(user.id, workout)
```

**Database Table**: `workouts`
- Automatic timestamps
- User isolation via RLS
- Sortable by date

---

### Nutrition Tracking

**Functions Available**:

```javascript
// Save a meal
saveMeal(userId, mealData)
// mealData = { meal_name, calories, protein, carbs, fats, meal_type }

// Get user's meals
getUserMeals(userId)
```

**Example Usage**:
```javascript
const meal = {
  meal_name: "Grilled Chicken Salad",
  calories: 450,
  protein: 35,
  carbs: 25,
  fats: 20,
  meal_type: "lunch"
}

await saveMeal(user.id, meal)
```

**Database Table**: `meals`
- Tracks macros
- Meal type categorization
- Time-stamped entries

---

### AI Chat History

**Functions Available**:

```javascript
// Save chat message
saveChatMessage(userId, message, response)

// Get chat history
getChatHistory(userId)
```

**Auto-Saved**:
- Every AI conversation
- User message and AI response paired
- Chronological order
- Available across sessions

**Database Table**: `chat_history`
- Conversation persistence
- Full history available
- Searchable by date

---

## 🤖 AI Features (Groq)

### General Chat

**Function**: `getChatResponse(userMessage, context)`

**Features**:
- Fitness and wellness expertise
- Personalized advice
- Evidence-based recommendations
- Encouraging tone

**Context Aware**:
- Pass user profile data
- Include workout history
- Reference past conversations

---

### Workout Plan Generator

**Function**: `generateWorkoutPlan(userProfile)`

**Input Parameters**:
```javascript
{
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced',
  goals: 'strength' | 'weight-loss' | 'muscle-gain' | 'endurance',
  daysPerWeek: number,
  equipment: 'gym' | 'home' | 'bodyweight'
}
```

**Output**: Complete weekly workout plan with:
- Exercises
- Sets and reps
- Rest periods
- Progression guidance

---

### Meal Plan Generator

**Function**: `generateMealPlan(userProfile)`

**Input Parameters**:
```javascript
{
  goal: 'weight-loss' | 'muscle-gain' | 'maintenance',
  diet: 'standard' | 'vegetarian' | 'vegan' | 'keto',
  calories: number,
  mealsPerDay: number
}
```

**Output**: Daily meal plan with:
- Recipes
- Macro breakdown
- Shopping list
- Prep instructions

---

### Progress Analyzer

**Function**: `analyzeProgress(workoutData, nutritionData)`

**Input Parameters**:
```javascript
workoutData: {
  count: number,
  avgDuration: number
}

nutritionData: {
  compliance: number (percentage),
  weightChange: number
}
```

**Output**: AI insights including:
- Progress assessment
- Recommendations
- Adjustments needed
- Motivation

---

## 🎨 Design System Features

### Custom Luxury Theme

**Colors** (in `tailwind.config.js`):
- `luxury-gold`: #D4AF37 - Premium accent
- `luxury-cream`: #F5F5DC - Subtle background
- `luxury-brown`: #8B7355 - Secondary actions
- `luxury-dark`: #1a1a1a - Text and navigation

**Usage in Components**:
```jsx
<div className="text-luxury-gold">Gold text</div>
<div className="bg-luxury-cream">Cream background</div>
<button className="border-luxury-brown">Brown border</button>
```

---

### Custom CSS Classes

**In `src/index.css`**:

1. **luxury-gradient**: Premium background gradient
2. **gold-gradient**: Gold color gradient
3. **text-gradient**: Gradient text effect
4. **luxury-card**: Premium card styling with shadow
5. **btn-luxury**: Primary button (dark with gold hover)
6. **btn-luxury-outline**: Secondary button (outlined)

**Usage**:
```jsx
<div className="luxury-card p-8">
  <h2 className="text-gradient">Gradient Title</h2>
  <button className="btn-luxury">Primary Action</button>
  <button className="btn-luxury-outline">Secondary Action</button>
</div>
```

---

### Typography System

**Headers** (Playfair Display - serif):
```jsx
<h1 className="font-serif text-5xl">Luxury Header</h1>
```

**Body Text** (Inter - sans):
```jsx
<p className="font-sans text-base">Body content</p>
```

---

### Responsive Features

**Breakpoints**:
- Mobile: `sm:` (640px)
- Tablet: `md:` (768px)
- Desktop: `lg:` (1024px)
- Large: `xl:` (1280px)

**Example**:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  {/* 1 col mobile, 2 tablet, 4 desktop */}
</div>
```

---

## 🔧 Developer Features

### Hot Module Replacement (HMR)
- Edit any file
- See changes instantly
- No manual refresh
- State preserved

### Fast Refresh
- React components update live
- Preserves local state
- Shows errors in overlay

### Build Optimization
- Tree shaking
- Code splitting
- CSS purging
- Asset optimization

---

## 📊 Data Flow Features

### Real-Time Updates
1. User takes action (log workout)
2. Data saved to Supabase
3. Dashboard auto-updates
4. AI analyzes new data
5. Insights refresh

### Offline Capability (Future)
- Service worker ready
- Cache API prepared
- Offline detection
- Sync on reconnect

---

## 🔐 Security Features

### Row Level Security (RLS)
- Users can only see their data
- Automatic filtering by user_id
- No manual security code needed

### Environment Variables
- API keys secured
- Not in source code
- Different per environment

### Input Validation
- Form validation ready
- SQL injection protected (Supabase)
- XSS protection (React)

---

## 🎯 Use Case Examples

### Complete User Journey

1. **Visit Homepage**
   - See luxury hero section
   - Explore program options
   - Read features and testimonials

2. **Try AI Chat**
   - Click chat button
   - Ask about fitness goals
   - Get personalized advice
   - Save conversation automatically

3. **Sign Up** (when implemented)
   - Create account
   - Set preferences
   - Start free trial

4. **View Dashboard**
   - See welcome message
   - View initial stats (0s)
   - Explore quick actions

5. **Log First Workout**
   - Click "Start Workout"
   - Complete exercises
   - Save workout data
   - See stats update

6. **Track Nutrition**
   - Log meals throughout day
   - Watch macro counters
   - Get AI recommendations

7. **Get AI Insights**
   - AI analyzes progress weekly
   - Provides recommendations
   - Adjusts plans automatically

---

This guide covers all major features. Each can be customized and extended based on your needs!
