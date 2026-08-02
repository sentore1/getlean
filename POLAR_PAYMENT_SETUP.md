# 💳 Polar Payment Integration - Complete Setup

Your pricing page is now connected to Polar.sh! Follow these steps to activate payments.

## ✅ What's Been Connected

- ✅ Pricing page integrated with Polar checkout
- ✅ "Get Started" buttons create Polar checkout sessions
- ✅ User authentication check before checkout
- ✅ Success page after payment
- ✅ Loading states during checkout creation
- ✅ Error handling

## 🚀 Setup Steps (15 minutes)

### Step 1: Set Up Polar Account

1. **Go to Polar.sh**
   - Visit: https://polar.sh
   - Sign up or log in

2. **Complete Onboarding**
   - Connect your bank account
   - Verify your business details
   - Accept terms

### Step 2: Get API Credentials

1. **Access Token**:
   - Dashboard → Settings → API Keys
   - Click "Create API Key"
   - Name: "LuxeFit Production"
   - Copy the token (starts with `polar_at_`)

2. **Organization ID**:
   - Dashboard → Settings → Organization
   - Copy your Organization ID (starts with `org_`)

3. **Update `.env.local`**:
   ```bash
   VITE_POLAR_ACCESS_TOKEN=polar_at_your_actual_token_here
   VITE_POLAR_ORGANIZATION_ID=org_your_actual_id_here
   VITE_POLAR_API_URL=https://api.polar.sh
   ```

### Step 3: Create Products in Polar

You need to create 4 products matching your pricing tiers:

#### Product 1: Starter - $15/month

1. Dashboard → Products → Create Product
2. Fill in:
   - **Name**: Starter Workout Plan
   - **Price**: $15.00
   - **Billing**: Recurring monthly
   - **Description**: AI-generated workout plans for beginners
3. Click "Create"
4. **Copy the Product ID** (starts with `prod_`)

#### Product 2: Essential - $25/month

1. Create Product
2. Fill in:
   - **Name**: Essential Plan (Workout OR Meal)
   - **Price**: $25.00
   - **Billing**: Recurring monthly
   - **Description**: Choose between advanced workout or meal plan
3. Click "Create"
4. **Copy the Product ID**

#### Product 3: Premium - $35/month

1. Create Product
2. Fill in:
   - **Name**: Premium Complete Plan
   - **Price**: $35.00
   - **Billing**: Recurring monthly
   - **Description**: Complete fitness and nutrition solution
3. Click "Create"
4. **Copy the Product ID**

#### Product 4: Elite - $45/month

1. Create Product
2. Fill in:
   - **Name**: Elite Ultimate Plan
   - **Price**: $45.00
   - **Billing**: Recurring monthly
   - **Description**: Everything included plus extras
3. Click "Create"
4. **Copy the Product ID**

### Step 4: Update Product IDs in Code

Open `src/pages/Pricing.jsx` and replace the `polarProductId` values:

```javascript
const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 15,
    polarProductId: 'prod_YOUR_STARTER_ID', // ← Replace this
    // ...
  },
  {
    id: 'essential',
    name: 'Essential',
    price: 25,
    polarProductId: 'prod_YOUR_ESSENTIAL_ID', // ← Replace this
    // ...
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 35,
    polarProductId: 'prod_YOUR_PREMIUM_ID', // ← Replace this
    // ...
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 45,
    polarProductId: 'prod_YOUR_ELITE_ID', // ← Replace this
    // ...
  }
]
```

### Step 5: Test the Integration

```bash
npm run dev
```

1. **Navigate to pricing**: http://localhost:3000/pricing
2. **Click "Get Started"** on any plan
3. **Check**:
   - User auth check (should prompt login if not authenticated)
   - Loading spinner appears
   - Redirects to Polar checkout
4. **Test payment** using test card: `4242 4242 4242 4242`
5. **Verify** redirects to success page

## 🔄 Complete Payment Flow

```
User clicks "Get Started"
    ↓
Check if user is logged in
    ↓ (if not logged in)
Show sign-in prompt
    ↓ (if logged in)
Create Polar checkout session
    ↓
Redirect to Polar checkout page
    ↓
User completes payment on Polar
    ↓
Polar processes payment
    ↓
Redirect to /success page
    ↓
Show welcome message
    ↓
User goes to dashboard
```

## 📝 Code Changes Made

### 1. Pricing.jsx - Added Polar Integration

**Added imports**:
```javascript
import { createCheckoutSession } from '../lib/polar'
import { getCurrentUser } from '../lib/supabase'
```

**Added state**:
```javascript
const [processingPlan, setProcessingPlan] = useState(null)
```

**Updated handleSelectPlan**:
- Checks user authentication
- Creates Polar checkout session
- Redirects to Polar
- Shows loading state
- Handles errors

**Added polarProductId to each plan**:
- Links each plan to Polar product

### 2. Success.jsx - Payment Confirmation

- Success message
- Plan confirmation
- Next steps guide
- Navigation to dashboard
- Email confirmation notice

### 3. App.jsx - Added Route

- `/success` route for post-payment

## 🎯 Important: Supabase URL Issue

⚠️ **Your `.env.local` has an incorrect Supabase URL**:

Current:
```bash
VITE_SUPABASE_URL=https://www.youtube.com/watch?v=8TKMihjndfY
```

Should be:
```bash
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
```

**Fix this** or user authentication won't work!

To get correct URL:
1. Go to your Supabase project
2. Settings → API
3. Copy "Project URL"

## 🔐 Security Best Practices

### Production Checklist

Before going live:

1. **Move API calls to backend**:
   - Don't expose Polar API token in frontend
   - Create backend API route: `/api/create-checkout`
   - Call Polar from server

2. **Set up webhooks**:
   - Polar → Webhooks → Add Endpoint
   - URL: `https://yourdomain.com/api/webhooks/polar`
   - Events: `subscription.created`, `subscription.updated`, `subscription.canceled`
   - Verify webhook signatures

3. **Save subscriptions to Supabase**:
   ```javascript
   // In webhook handler
   await supabase.from('subscriptions').insert({
     user_id: userId,
     polar_subscription_id: event.data.id,
     status: event.data.status,
     plan_id: event.data.product_id
   })
   ```

4. **Use production API keys**:
   - Switch from test to live keys
   - Update `.env.local`

## 🧪 Testing

### Test Cards (Polar Test Mode)

Success:
```
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
ZIP: Any 5 digits
```

Declined:
```
Card: 4000 0000 0000 0002
```

### Test Checklist

- [ ] User must be logged in to proceed
- [ ] Loading state shows during checkout creation
- [ ] Redirects to Polar checkout page
- [ ] Can complete payment with test card
- [ ] Redirects to success page after payment
- [ ] Success page shows correct plan name
- [ ] Can navigate to dashboard from success page
- [ ] Error handling works for failed checkout

## 🔧 Troubleshooting

### "Failed to create checkout session"

**Check**:
1. Polar API token is correct in `.env.local`
2. Organization ID is correct
3. Product IDs match your Polar products
4. Dev server restarted after changing `.env.local`

### "Please sign in or create an account"

**Solution**:
- User is not authenticated
- Fix Supabase URL issue first
- Implement sign-up/login pages
- Or allow checkout without account (update code)

### Redirect not working

**Check**:
1. Success URL is correct: `${window.location.origin}/success?plan=${plan.id}`
2. `/success` route exists in App.jsx
3. No console errors

### Webhook not firing

**Steps**:
1. Webhook URL must be publicly accessible (use ngrok for local testing)
2. Verify webhook secret matches
3. Check Polar webhook delivery logs

## 📊 Next Steps

### Immediate (Required)
1. ✅ Create Polar account
2. ✅ Get API credentials
3. ✅ Create 4 products
4. ✅ Update product IDs in code
5. ✅ Fix Supabase URL
6. ✅ Test with test cards

### Soon (Recommended)
1. Create sign-up/login pages
2. Set up Polar webhooks
3. Save subscriptions to Supabase
4. Create subscription management page
5. Add customer portal access

### Production (Before Launch)
1. Move Polar API calls to backend
2. Use production API keys
3. Test real payments
4. Set up monitoring
5. Create refund policy page

## 📖 Resources

- **Polar Docs**: https://docs.polar.sh
- **Polar Dashboard**: https://polar.sh/dashboard
- **Checkout API**: https://docs.polar.sh/api/checkout
- **Webhooks**: https://docs.polar.sh/webhooks

## 💡 Pro Tips

✅ **Test thoroughly** with test cards before going live  
✅ **Use webhooks** to keep subscription status synced  
✅ **Save everything** to Supabase for your own records  
✅ **Show loading states** for better UX  
✅ **Handle errors gracefully** with helpful messages  
✅ **Email confirmations** build trust  

---

## 🎉 You're Ready!

Your payment system is fully integrated with Polar! Just:

1. Add your Polar credentials to `.env.local`
2. Create products in Polar dashboard
3. Update product IDs in the code
4. Test the flow
5. Start accepting payments!

**Questions?** Check POLAR_SETUP.md for more details or contact Polar support.
