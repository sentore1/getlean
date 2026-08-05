# Polar Payment Configuration Steps

## Current Issues Fixed:
✅ API URL corrected to `https://api.polar.sh`
✅ Better error handling added
✅ Checkout API endpoint updated

## Steps to Complete Setup:

### 1. Get Your Polar Organization ID

1. Go to https://polar.sh/dashboard
2. Log in to your account
3. Click on your organization name in the top left
4. Go to **Settings** → **General**
5. Copy your **Organization ID**
6. Paste it in `.env.local` file:
   ```
   VITE_POLAR_ORGANIZATION_ID=your_actual_org_id_here
   ```

### 2. Create Products in Polar

You need to create 3-4 products in your Polar dashboard:

1. Go to https://polar.sh/dashboard
2. Click **Products** in the sidebar
3. Click **Create Product**
4. Create each plan:

   **Plan 1: Elite Training**
   - Name: Elite Training
   - Description: AI-powered workout plans
   - Price: $29/month (or your preferred price)
   - Type: Subscription
   - Copy the **Product Price ID** after creation

   **Plan 2: Premium Nutrition**
   - Name: Premium Nutrition
   - Description: Personalized meal plans
   - Price: $35/month
   - Type: Subscription

   **Plan 3: Complete Wellness**
   - Name: Complete Wellness
   - Description: Everything included
   - Price: $45/month
   - Type: Subscription

### 3. Update Product IDs in Your Code

After creating products in Polar, you'll get **Product Price IDs** (they look like `prcp_xxxxx`).

Open `src/components/PricingPlans.jsx` and update the `loadProducts()` function to use your actual product IDs, OR fetch them dynamically from Polar API.

### 4. Test the Configuration

1. Restart your dev server:
   ```bash
   npm run dev
   ```

2. Go to your pricing page
3. Click "Get Started" on any plan
4. You should be redirected to Polar's checkout page

### 5. Alternative: Bypass Authentication Temporarily

If you want to test payments WITHOUT requiring users to sign up first, you can modify the code:

Open `src/components/PricingPlans.jsx` and replace the `handleSubscribe` function:

```javascript
const handleSubscribe = async (productId, productName) => {
  setProcessingCheckout(productId)

  try {
    // Skip authentication check for testing
    const email = prompt('Enter your email:')
    if (!email) {
      setProcessingCheckout(null)
      return
    }

    // Create checkout session
    const checkout = await createCheckoutSession(
      productId,
      `${window.location.origin}/success?subscription=success`,
      {
        email: email,
        name: email.split('@')[0],
      }
    )

    // Redirect to Polar checkout
    if (checkout.url) {
      window.location.href = checkout.url
    }
  } catch (error) {
    console.error('Checkout error:', error)
    alert(`Failed to start checkout: ${error.message}`)
  } finally {
    setProcessingCheckout(null)
  }
}
```

## Common Errors and Solutions:

### Error: "Organization ID not configured"
- Make sure you've added your Polar organization ID to `.env.local`
- Restart your dev server after changing environment variables

### Error: "Product not found"
- Verify your product IDs in Polar dashboard
- Make sure you're using the **Product Price ID**, not the Product ID

### Error: "Unauthorized"
- Check your Polar access token is correct
- Make sure the token has the right permissions

### Error: "Failed to fetch"
- Check your internet connection
- Verify the Polar API is accessible: https://api.polar.sh

## Need Help?

1. Check browser console for detailed error messages
2. Check Polar documentation: https://docs.polar.sh
3. Verify all environment variables are set correctly in `.env.local`
