# 🎯 How to Add Your Polar Product Prices

## Current Status:
✅ Organization ID added  
❌ Access token expired (need new one)  
❌ Product Price IDs need to be added

---

## Option 1: Get New Token & Auto-Fetch (Recommended)

### Step 1: Get New Access Token

1. Go to: **https://polar.sh/dashboard**
2. Click your **profile picture** (top right)
3. Click **Settings**
4. Click **API** (in sidebar)
5. Click **Create Token**
6. Name: `LuxeFit`
7. Permissions: 
   - ✅ `products:read`
   - ✅ `checkouts:write`
8. Click **Create**
9. **COPY THE TOKEN** (you only see it once!)

### Step 2: Update .env.local

Open `c:\learn\.env.local` and replace the token:

```env
VITE_POLAR_ACCESS_TOKEN=polar_oat_YOUR_NEW_TOKEN_HERE
```

### Step 3: Fetch Your Products

Run in terminal:
```bash
node fetch-polar-products.js
```

This will show all your products and their Price IDs!

### Step 4: Update Code

See the output from the script and update `src/pages/Pricing.jsx` (instructions below)

---

## Option 2: Manual Entry (If You Already Know Your Price IDs)

### Step 1: Get Your Price IDs from Polar

1. Go to: **https://polar.sh/dashboard**
2. Click **Products** (sidebar)
3. Click on each product
4. Find the **Prices** section
5. Copy each **Price ID** (looks like `prcp_2a7b8c9d10e11f...`)

### Step 2: Open Pricing File

Open: **`c:\learn\src\pages\Pricing.jsx`**

### Step 3: Find the Plans Array (around line 13)

Look for this section:

```javascript
const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 15,
    polarProductId: 'prod_starter_workout', // ← CHANGE THIS LINE
    // ...
  },
```

### Step 4: Replace Product IDs

Replace the placeholder IDs with your actual Price IDs:

```javascript
const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 15,
    polarProductId: 'prcp_YOUR_ACTUAL_PRICE_ID_1', // ← Paste your real Price ID here
    description: 'Perfect for beginners starting their fitness journey',
    // ...
  },
  {
    id: 'essential',
    name: 'Essential',
    price: 25,
    polarProductId: 'prcp_YOUR_ACTUAL_PRICE_ID_2', // ← Paste your real Price ID here
    description: 'Get either complete workout or nutrition guidance',
    // ...
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 35,
    polarProductId: 'prcp_YOUR_ACTUAL_PRICE_ID_3', // ← Paste your real Price ID here
    description: 'Complete fitness and nutrition solution',
    // ...
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 45,
    polarProductId: 'prcp_YOUR_ACTUAL_PRICE_ID_4', // ← Paste your real Price ID here
    description: 'Everything you need for total transformation',
    // ...
  }
]
```

### Step 5: Save the File

Press `Ctrl+S` to save

### Step 6: Restart Dev Server

```bash
Ctrl+C
npm run dev
```

---

## Example with Real IDs:

```javascript
const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 15,
    polarProductId: 'prcp_2a7b8c9d10e11f12g13h14i', // Real Polar Price ID
    // ...
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 35,
    polarProductId: 'prcp_abc123def456ghi789jkl012', // Real Polar Price ID
    // ...
  },
]
```

---

## Important Notes:

### ⚠️ Use PRICE IDs, not Product IDs!

- ❌ Wrong: `prod_abc123` (Product ID)
- ✅ Correct: `prcp_abc123` (Price ID)

### 💡 Price IDs Start With:
- `prcp_` for Price IDs ← **This is what you need!**
- `prod_` for Product IDs ← Don't use this

### 🔍 Where to Find Price IDs:

In Polar Dashboard:
1. Products → Click on a product
2. Scroll to **Prices** section
3. Each price has its own ID
4. Click the copy icon next to the ID

---

## After Updating:

### Test It:

1. Restart dev server (`Ctrl+C` then `npm run dev`)
2. Go to pricing page
3. Yellow "Demo Mode" banner should be **GONE**
4. Click "Get Started"
5. Enter email
6. You should be redirected to **real Polar checkout page** 🎉

---

## Still See Demo Mode After Adding IDs?

Check:
1. ✅ Organization ID in .env.local
2. ✅ Valid access token in .env.local
3. ✅ Price IDs start with `prcp_` not `prod_`
4. ✅ Dev server restarted
5. ✅ Browser cache cleared (Ctrl+Shift+R)

---

## Need Help?

Run the fetch script to see all your products:
```bash
node fetch-polar-products.js
```

(After getting a new access token)
