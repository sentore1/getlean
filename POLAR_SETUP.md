# 🔌 Polar.sh Integration Setup

Complete guide to connect Polar.sh for payments and subscriptions to your LuxeFit platform.

## What is Polar.sh?

Polar is a modern payment and subscription platform designed for developers. Perfect for:
- 💳 Subscription management
- 💰 One-time payments
- 📊 Revenue analytics
- 🎯 Customer management

## Quick Setup (5 Steps)

### Step 1: Create Polar.sh Account

1. Go to https://polar.sh
2. Click "Sign Up" or "Get Started"
3. Create your account (GitHub login available)
4. Complete onboarding

### Step 2: Get Your API Credentials

**Access Token:**
1. Go to Polar Dashboard
2. Click on your profile (top right)
3. Go to "Settings" → "API Keys"
4. Click "Create API Key"
5. Give it a name (e.g., "LuxeFit Production")
6. Copy the access token (save it securely!)

**Organization ID:**
1. In Polar Dashboard, go to "Settings"
2. Look for "Organization" section
3. Copy your Organization ID
4. Or find it in the URL: `polar.sh/dashboard/{organization-id}`

### Step 3: Update Environment Variables

Open your `.env.local` file and update these values:

```bash
# Polar.sh Configuration
VITE_POLAR_ACCESS_TOKEN=polar_at_xxxxxxxxxxxxxxxxxxxx
VITE_POLAR_ORGANIZATION_ID=org_xxxxxxxxxxxx
VITE_POLAR_API_URL=https://api.polar.sh
```

⚠️ **Important**: Never commit your `.env.local` file with real credentials!

### Step 4: Create Products in Polar

1. Go to Polar Dashboard → "Products"
2. Click "Create Product"
3. Set up your fitness plans:

**Example Products:**
```
Product 1: Elite Training - Monthly
- Price: $49/month
- Recurring: Yes
- Features: AI coaching, Custom workouts, Progress tracking

Product 2: Premium Nutrition - Monthly  
- Price: $39/month
- Recurring: Yes
- Features: Meal plans, Macro tracking, Recipe database

Product 3: Complete Wellness - Monthly
- Price: $79/month
- Recurring: Yes
- Features: Everything included
```

4. Copy each Product ID for use in your app

### Step 5: Test the Integration

```bash
npm run dev
```

Your Polar integration is ready! 🎉

## Using Polar in Your App

### Import the Functions

```javascript
import { 
  getProducts, 
  createCheckoutSession,
  getCustomerSubscriptions 
} from './lib/polar'
```

### Example: Display Pricing Plans

```javascript
import { getProducts } from './lib/polar'
import { useState, useEffect } from 'react'

function PricingPlans() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts()
      setProducts(data.products)
    }
    fetchProducts()
  }, [])

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price / 100}/month</p>
          <button onClick={() => handleSubscribe(product.id)}>
            Subscribe
          </button>
        </div>
      ))}
    </div>
  )
}
```

### Example: Create Checkout

```javascript
import { createCheckoutSession } from './lib/polar'

const handleSubscribe = async (productId) => {
  try {
    const checkout = await createCheckoutSession(
      productId,
      'https://yourdomain.com/success',
      {
        email: user.email,
        name: user.name,
      }
    )
    
    // Redirect to checkout
    window.location.href = checkout.url
  } catch (error) {
    console.error('Checkout error:', error)
  }
}
```

### Example: Check User Subscriptions

```javascript
import { getCustomerSubscriptions } from './lib/polar'

const checkSubscription = async (customerId) => {
  const { subscriptions } = await getCustomerSubscriptions(customerId)
  
  const hasActiveSubscription = subscriptions.some(
    sub => sub.status === 'active'
  )
  
  if (hasActiveSubscription) {
    // Grant access to premium features
  }
}
```

## Integration with Supabase

Store subscription data in your Supabase database:

### Create Subscriptions Table

```sql
CREATE TABLE subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  polar_subscription_id TEXT NOT NULL,
  polar_customer_id TEXT NOT NULL,
  status TEXT NOT NULL,
  product_id TEXT NOT NULL,
  current_period_start TIMESTAMP WITH TIME ZONE,
  current_period_end TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read own subscriptions
CREATE POLICY "Users can read own subscriptions" ON subscriptions
  FOR SELECT USING (auth.uid() = user_id);
```

### Save Subscription to Supabase

```javascript
import { supabase } from './lib/supabase'

const saveSubscription = async (userId, subscriptionData) => {
  const { data, error } = await supabase
    .from('subscriptions')
    .insert([
      {
        user_id: userId,
        polar_subscription_id: subscriptionData.id,
        polar_customer_id: subscriptionData.customer_id,
        status: subscriptionData.status,
        product_id: subscriptionData.product_id,
        current_period_start: subscriptionData.current_period_start,
        current_period_end: subscriptionData.current_period_end,
      }
    ])
  
  return { data, error }
}
```

## Webhook Setup (Important!)

Webhooks keep your app synced with Polar events.

### Step 1: Create Webhook Endpoint

Create a serverless function or API endpoint:

```javascript
// Example: /api/webhooks/polar
export async function POST(request) {
  const signature = request.headers.get('polar-signature')
  const payload = await request.text()
  
  // Verify signature (important for security!)
  // Update your database based on event
  
  const event = JSON.parse(payload)
  
  switch (event.type) {
    case 'subscription.created':
      // Handle new subscription
      break
    case 'subscription.updated':
      // Handle subscription update
      break
    case 'subscription.canceled':
      // Handle cancellation
      break
  }
  
  return new Response('OK', { status: 200 })
}
```

### Step 2: Register Webhook in Polar

1. Go to Polar Dashboard → "Webhooks"
2. Click "Add Webhook"
3. Enter your webhook URL: `https://yourdomain.com/api/webhooks/polar`
4. Select events to listen for:
   - subscription.created
   - subscription.updated
   - subscription.canceled
   - payment.succeeded
   - payment.failed
5. Save webhook
6. Copy webhook secret

### Step 3: Add Webhook Secret to .env

```bash
POLAR_WEBHOOK_SECRET=whsec_xxxxxxxxxxxx
```

## Available Functions

All functions are in `src/lib/polar.js`:

### Products
- `getProducts()` - Get all products
- `getProduct(productId)` - Get single product

### Checkout
- `createCheckoutSession(productId, successUrl, customerInfo)` - Create checkout

### Subscriptions
- `getCustomerSubscriptions(customerId)` - Get customer's subscriptions
- `cancelSubscription(subscriptionId)` - Cancel a subscription

### Customer Portal
- `getCustomerPortalUrl(customerId)` - Get portal URL for customer management

## Security Best Practices

⚠️ **Important Security Notes:**

1. **Never expose API tokens in frontend**
   - Current implementation is for development
   - In production, proxy all Polar API calls through your backend
   - Use server-side API routes

2. **Verify webhooks**
   - Always verify webhook signatures
   - Don't trust webhook data without verification

3. **Use environment variables**
   - Never hardcode API keys
   - Use different keys for dev/production

## Production Setup

For production, create a backend API:

```javascript
// Backend API route: /api/polar/checkout
export async function POST(request) {
  const { productId, userId } = await request.json()
  
  // Call Polar API from server
  const checkout = await fetch('https://api.polar.sh/v1/checkouts', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.POLAR_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      product_id: productId,
      customer_id: userId,
      success_url: 'https://yourdomain.com/success',
    }),
  })
  
  return checkout.json()
}
```

Then call from frontend:
```javascript
const checkout = await fetch('/api/polar/checkout', {
  method: 'POST',
  body: JSON.stringify({ productId, userId }),
})
```

## Testing

### Test Mode

Polar provides test mode for development:
1. Use test API keys (prefix: `polar_test_`)
2. Use test credit cards
3. No real charges

### Test Credit Cards

```
Card: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
```

## Troubleshooting

### API Returns 401 Unauthorized

- Check if `VITE_POLAR_ACCESS_TOKEN` is set correctly
- Verify token hasn't been revoked
- Ensure token has correct permissions

### Products Not Loading

- Verify `VITE_POLAR_ORGANIZATION_ID` is correct
- Check if products exist in Polar Dashboard
- Look at browser console for errors

### Checkout Not Working

- Verify product ID is correct
- Check success URL is valid HTTPS URL
- Ensure customer email is valid

### Webhooks Not Firing

- Verify webhook URL is publicly accessible
- Check webhook is enabled in Polar Dashboard
- Look at webhook delivery logs in Polar

## Next Steps

1. ✅ Set up Polar account and get credentials
2. ✅ Create products in Polar Dashboard
3. ✅ Update `.env.local` with API keys
4. ✅ Build pricing page component
5. ✅ Implement checkout flow
6. ✅ Set up webhooks
7. ✅ Create subscription management UI
8. ✅ Test with test cards
9. ✅ Move to production with real API keys

## Resources

- **Polar Documentation**: https://docs.polar.sh
- **API Reference**: https://docs.polar.sh/api
- **Dashboard**: https://polar.sh/dashboard
- **Support**: support@polar.sh

## Example: Complete Pricing Component

See `POLAR_PRICING_EXAMPLE.md` for a full working example!

---

**Need help?** Check the Polar documentation or reach out to their support team!
