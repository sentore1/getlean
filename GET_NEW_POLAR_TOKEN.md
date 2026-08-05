# How to Get a New Polar Access Token

## Your current token is expired/invalid!

### Steps to Get New Token:

1. **Go to Polar Dashboard**  
   → https://polar.sh/dashboard

2. **Click on Your Profile/Avatar** (top right corner)

3. **Click "Settings"**

4. **Navigate to "API" or "Access Tokens"** (in the sidebar)

5. **Click "Create Token" or "Generate New Token"**

6. **Configure the Token:**
   - **Name:** `LuxeFit App`
   - **Permissions:** Select these:
     - ✅ `products:read`
     - ✅ `checkouts:write`
     - ✅ `subscriptions:read`

7. **Click "Create" or "Generate"**

8. **Copy the Token** (starts with `polar_oat_...`)
   - ⚠️ You can only see it once!

9. **Update `.env.local` file:**
   ```env
   VITE_POLAR_ACCESS_TOKEN=polar_oat_YOUR_NEW_TOKEN_HERE
   ```

10. **Restart Dev Server:**
    ```bash
    Ctrl+C
    npm run dev
    ```

---

## After Getting New Token:

Run this command to fetch your products:
```bash
node fetch-polar-products.js
```

This will show you all your product IDs and price IDs!

---

## Don't Have Products Yet?

### Create Products in Polar:

1. Go to https://polar.sh/dashboard
2. Click **"Products"** in sidebar
3. Click **"Create Product"**
4. Fill in:
   - **Name:** Elite Training
   - **Description:** AI-powered workout plans
   - **Type:** Subscription
   - **Price:** $29/month (or your amount)
5. Click **Save**
6. **Copy the Product Price ID** (looks like `prcp_xxxxx`)
7. Repeat for other plans

### Suggested Products:

| Name | Price | Description |
|------|-------|-------------|
| Starter | $15/month | Perfect for beginners |
| Essential | $29/month | Workout OR Meal Plan |
| Premium | $39/month | Complete fitness solution |
| Elite | $49/month | Everything included |

---

## Quick Alternative: Manual Price Entry

If you already have products in Polar, you can manually add the price IDs:

1. Go to Polar dashboard → Products
2. Click on each product
3. Find the **Price ID** (prcp_xxxxx)
4. Copy it
5. Update in `src/pages/Pricing.jsx`:

```javascript
const plans = [
  {
    // ...
    polarProductId: 'prcp_YOUR_PRICE_ID_HERE', // ← Paste here
  },
  // ... repeat for other plans
]
```

6. Also update in `src/components/PricingPlans.jsx` if needed

7. Restart dev server

---

## Still Having Issues?

Check:
- Organization ID is correct (you already have this ✅)
- Access token has proper permissions
- Products exist in your Polar dashboard
- Price IDs are from the "Prices" section, not product IDs
