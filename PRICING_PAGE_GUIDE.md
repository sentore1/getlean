# 💰 Pricing Page Guide

Complete guide to your new pricing and checkout pages.

## ✅ What's Been Created

### 1. Pricing Page (`/pricing`)
- **4 pricing tiers**: $15, $25, $35, $45
- **Clear inclusions**: Shows what's included (Workout Plan, Meal Plan, or both)
- **Monthly/Annual toggle**: Save 20% with annual billing
- **Popular plan badge**: Highlights the Premium $35 plan
- **FAQ section**: Answers common questions
- **Trust indicators**: Money-back guarantee, cancel anytime, etc.

### 2. Checkout Page (`/checkout`)
- **Order summary**: Shows selected plan and price
- **Payment form**: Email, name, card details
- **Security indicators**: Lock icons and SSL messaging
- **What's included**: Displays plan features
- **Back to pricing**: Easy navigation

### 3. Connected Buttons
- **"Begin Your Journey"** → Pricing page
- **"Explore Programs"** → Pricing page
- **Plan cards** → Checkout page

## 💵 Pricing Structure

### Starter - $15/month
- ✅ **Includes**: Workout Plan only
- Perfect for: Beginners
- Features:
  - AI workout plans
  - Basic exercise library
  - Progress tracking
  - Weekly updates
  - Email support

### Essential - $25/month
- ✅ **Includes**: Choose Workout Plan OR Meal Plan
- Perfect for: Single-focus users
- Features:
  - Advanced personalization
  - Comprehensive tracking
  - Video demonstrations
  - Priority support

### Premium - $35/month ⭐ Most Popular
- ✅ **Includes**: Both Workout + Meal Plans
- Perfect for: Complete transformation
- Features:
  - AI workout plans
  - Custom meal plans
  - Full exercise library (500+)
  - Recipe database (300+)
  - Progress tracking
  - Nutrition guidance
  - Priority support

### Elite - $45/month
- ✅ **Includes**: Everything + Extras
- Perfect for: Maximum results
- Features:
  - Everything in Premium
  - Advanced AI (GPT-4)
  - Supplement plans
  - Recovery tracking
  - Mental wellness
  - Live coaching (2x/month)
  - 24/7 support

## 🎨 Visual Design

### Icons Show What's Included
- 🏋️ **Dumbbell icon** = Workout Plan
- 🍎 **Apple icon** = Meal Plan
- ✨ **Sparkles icon** = Extra features

### Color Coding
- **Popular plan**: Gold ring highlight
- **Included features**: Green checkmarks
- **Not included**: Gray X marks
- **CTAs**: Dark buttons for popular, outlined for others

## 📱 User Flow

### Journey 1: From Hero
```
Home Page
  ↓ Click "Begin Your Journey"
Pricing Page
  ↓ Select a Plan
Checkout Page
  ↓ Complete Payment
Dashboard (Success)
```

### Journey 2: Direct Navigation
```
Any Page
  ↓ Click "Explore Programs"
Pricing Page
  ↓ Compare Plans
Select & Checkout
```

## 🔧 Customization

### Change Prices

Edit `src/pages/Pricing.jsx`:

```javascript
const plans = [
  {
    id: 'starter',
    price: 15,  // Change this
    // ...
  },
  // ...
]
```

### Add/Remove Plans

Add a new plan object to the `plans` array:

```javascript
{
  id: 'custom',
  name: 'Custom Plan',
  price: 29,
  description: 'Your description',
  popular: false,
  includes: {
    workoutPlan: true,
    mealPlan: true,
  },
  features: [
    'Feature 1',
    'Feature 2',
  ],
  notIncluded: []
}
```

### Change Annual Discount

Currently 20% off. To change:

```javascript
const getAnnualPrice = (monthlyPrice) => {
  return Math.round(monthlyPrice * 12 * 0.8) // 0.8 = 20% off
  // For 25% off: use 0.75
  // For 15% off: use 0.85
}
```

## 🔗 Integration with Payment Providers

### Option 1: Polar.sh (Already Set Up)

Update checkout to use Polar:

```javascript
import { createCheckoutSession } from '../lib/polar'

const handleSelectPlan = async (plan) => {
  const checkout = await createCheckoutSession(
    plan.polarProductId, // Add this to each plan
    window.location.origin + '/success',
    { email: formData.email }
  )
  window.location.href = checkout.url
}
```

### Option 2: Stripe

```javascript
import { loadStripe } from '@stripe/stripe-js'

const stripe = await loadStripe('your_publishable_key')

const handleCheckout = async (priceId) => {
  const { error } = await stripe.redirectToCheckout({
    lineItems: [{ price: priceId, quantity: 1 }],
    mode: 'subscription',
    successUrl: window.location.origin + '/success',
    cancelUrl: window.location.origin + '/pricing',
  })
}
```

### Option 3: PayPal

Add PayPal buttons to checkout page.

## 🎯 Features to Add Next

### Immediate Enhancements
1. ✅ Success page after payment
2. ✅ Email confirmation
3. ✅ Save subscription to Supabase
4. ✅ Restrict dashboard access to paid users

### Future Enhancements
1. ⭐ Coupon/promo codes
2. ⭐ Team/family plans
3. ⭐ Gift subscriptions
4. ⭐ Plan comparison tool
5. ⭐ Live chat support

## 📊 Analytics to Track

Monitor these metrics:
- **Pricing page views**
- **Plan selection rates** (which plan is most chosen)
- **Checkout abandonment**
- **Conversion rate** (pricing → checkout → paid)
- **Average revenue per user**

Add tracking:

```javascript
// In Pricing.jsx
useEffect(() => {
  // Track page view
  analytics.track('Pricing Page Viewed')
}, [])

const handleSelectPlan = (plan) => {
  // Track plan selection
  analytics.track('Plan Selected', {
    plan: plan.name,
    price: plan.price
  })
  navigate(`/checkout?plan=${plan.id}`)
}
```

## 🧪 Testing Checklist

Before launch:

- [ ] All 4 plans display correctly
- [ ] Monthly/Annual toggle works
- [ ] Icons show correct inclusions
- [ ] "Begin Your Journey" navigates to pricing
- [ ] Plan selection navigates to checkout
- [ ] Checkout form validation works
- [ ] Back button returns to pricing
- [ ] Mobile responsive on all screen sizes
- [ ] FAQ section is clear
- [ ] Trust indicators display
- [ ] Links work (Terms, Privacy)

## 🚀 Quick Start

1. **View pricing page**:
   ```
   http://localhost:3000/pricing
   ```

2. **Test checkout**:
   - Click any "Get Started" button
   - Check URL has `?plan=starter` (or other plan)
   - Fill out form

3. **Customize**:
   - Edit `src/pages/Pricing.jsx` for pricing
   - Edit `src/pages/Checkout.jsx` for checkout

## 💡 Pro Tips

✅ **Highlight value**: Show annual savings clearly  
✅ **Social proof**: Add testimonials on pricing page  
✅ **Urgency**: Consider limited-time offers  
✅ **Simplicity**: Keep checkout form minimal  
✅ **Trust**: Display security badges  
✅ **Support**: Make it easy to contact you  

## 🔐 Security Notes

⚠️ **Important**: 
- Never store card details in your database
- Use PCI-compliant payment processors (Stripe, Polar)
- Always use HTTPS in production
- Validate all form inputs
- Implement rate limiting

## 📖 Related Documentation

- **Polar Setup**: POLAR_SETUP.md
- **Supabase Integration**: SETUP.md
- **Components**: PROJECT_STRUCTURE.md

---

Your pricing page is ready to accept customers! 🎉

**Next steps**: 
1. Integrate with Polar.sh or Stripe
2. Set up webhooks for subscription events
3. Create success/confirmation pages
4. Test with real payments (test mode first!)
