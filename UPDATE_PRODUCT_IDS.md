# How to Update Product IDs After Creating Them in Polar

Once you've created products in your Polar dashboard, you need to update the product IDs in your code.

## Where to Update:

### File: `src/pages/Pricing.jsx`

Find this section (around line 12-70):

```javascript
const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 15,
    polarProductId: 'prod_starter_workout', // ← CHANGE THIS
    // ...
  },
  {
    id: 'essential',
    name: 'Essential',
    price: 25,
    polarProductId: 'prod_essential_choice', // ← CHANGE THIS
    // ...
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 35,
    polarProductId: 'prod_premium_complete', // ← CHANGE THIS
    // ...
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 45,
    polarProductId: 'prod_elite_ultimate', // ← CHANGE THIS
    // ...
  }
]
```

## Steps:

### 1. Create Products in Polar Dashboard

Go to https://polar.sh/dashboard → Products → Create Product

For each plan, create:

**Elite Training:**
- Name: Elite Training
- Price: $29/month (or your preferred amount)
- Type: Subscription
- Click Save
- **Copy the Product Price ID** (looks like `prcp_2a7b8c9d...`)

**Premium Nutrition:**
- Name: Premium Nutrition  
- Price: $35/month
- Type: Subscription
- Click Save
- **Copy the Product Price ID**

**Complete Wellness:**
- Name: Complete Wellness
- Price: $45/month
- Type: Subscription
- Click Save
- **Copy the Product Price ID**

### 2. Update the Code

Replace the placeholder IDs with your actual Product Price IDs:

```javascript
const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 15,
    polarProductId: 'prcp_YOUR_ACTUAL_ID_1', // ← Paste your real ID
    // ...
  },
  {
    id: 'essential',
    name: 'Essential',
    price: 25,
    polarProductId: 'prcp_YOUR_ACTUAL_ID_2', // ← Paste your real ID
    // ...
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 35,
    polarProductId: 'prcp_YOUR_ACTUAL_ID_3', // ← Paste your real ID
    // ...
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 45,
    polarProductId: 'prcp_YOUR_ACTUAL_ID_4', // ← Paste your real ID
    // ...
  }
]
```

### 3. Restart Dev Server

```bash
Ctrl+C
npm run dev
```

### 4. Test

1. Go to pricing page
2. Click "Get Started"
3. You should be redirected to real Polar checkout page (not demo)

## Alternative: Fetch Products Dynamically

Instead of hardcoding, you can fetch products from Polar API. Your `PricingPlans.jsx` component already does this!

Just make sure your product names in Polar match the names expected in the code, and the component will automatically map them.

## Note on Product Price IDs vs Product IDs

⚠️ **Important:** Polar has two types of IDs:

- **Product ID** (e.g., `prod_abc123`) - The product itself
- **Product Price ID** (e.g., `prcp_xyz789`) - The specific price/plan for that product

You need the **Product Price ID** for checkouts, not the product ID!

In the Polar dashboard:
1. Click on a product
2. You'll see its prices listed
3. Each price has its own ID - that's what you need
4. Click the copy icon next to the price ID
