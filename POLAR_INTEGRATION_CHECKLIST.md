# ✅ Polar Integration Checklist

## Current Status:

✅ Supabase configured and working  
✅ Polar Organization ID added  
⏳ Polar Access Token (needs refresh)  
⏳ Product Price IDs (need to add)

---

## Complete These Steps:

### ☐ Step 1: Get New Access Token

**Why:** Your current token is expired/invalid

**How:**
1. Go to https://polar.sh/dashboard
2. Profile → Settings → API
3. Create Token with permissions:
   - `products:read`
   - `checkouts:write`
4. Copy the token
5. Update `.env.local`:
   ```
   VITE_POLAR_ACCESS_TOKEN=your_new_token_here
   ```

**File to edit:** `c:\learn\.env.local`  
**Guide:** See `GET_NEW_POLAR_TOKEN.md`

---

### ☐ Step 2: Create Products in Polar (if not done)

**What to create:**
- Product 1: Starter - $15/month
- Product 2: Essential - $29/month  
- Product 3: Premium - $39/month
- Product 4: Elite - $49/month

**How:**
1. Go to https://polar.sh/dashboard
2. Products → Create Product
3. Fill in name, price, type (subscription)
4. Save
5. Copy the **Price ID** (starts with `prcp_`)

**Where to save IDs:** Use `MY_POLAR_PRICE_IDS.txt` as a template

---

### ☐ Step 3: Fetch Products (Optional but Helpful)

**After getting new token:**

Run in terminal:
```bash
node fetch-polar-products.js
```

This shows all your products and Price IDs automatically!

---

### ☐ Step 4: Update Price IDs in Code

**File to edit:** `c:\learn\src\pages\Pricing.jsx`

**What to change:**
Find the `plans` array (around line 13) and update each `polarProductId`:

```javascript
polarProductId: 'prcp_YOUR_ACTUAL_PRICE_ID_HERE'
```

**Guide:** See `HOW_TO_ADD_PRICES.md` for detailed instructions

---

### ☐ Step 5: Restart Dev Server

**Important:** Environment variables only load on startup!

```bash
Ctrl+C
npm run dev
```

---

### ☐ Step 6: Test Real Checkout

1. Go to your pricing page
2. Yellow "Demo Mode" banner should be **gone**
3. Click "Get Started" on any plan
4. Enter email
5. Should redirect to **real Polar checkout page** 🎉

---

## Quick Reference:

| What | Value | Status |
|------|-------|--------|
| Organization ID | `896a8581-7b4c-4cb3-8b83-602c0bbc46a5` | ✅ Done |
| Access Token | `polar_oat_...` | ❌ Expired |
| Product 1 Price ID | `prcp_...` | ⏳ Pending |
| Product 2 Price ID | `prcp_...` | ⏳ Pending |
| Product 3 Price ID | `prcp_...` | ⏳ Pending |

---

## Files That Help:

- 📄 **GET_NEW_POLAR_TOKEN.md** - How to get new token
- 📄 **HOW_TO_ADD_PRICES.md** - Where to add Price IDs  
- 📄 **MY_POLAR_PRICE_IDS.txt** - Template to track your IDs
- 📄 **fetch-polar-products.js** - Auto-fetch script

---

## Common Issues:

### "Still seeing Demo Mode after adding IDs?"
- Check token is valid (not expired)
- Check Price IDs start with `prcp_` not `prod_`
- Restart dev server
- Clear browser cache (Ctrl+Shift+R)

### "Token doesn't work?"
- Generate new one with correct permissions
- Copy the entire token including `polar_oat_` prefix
- No spaces before/after in .env.local

### "Can't find Price IDs?"
- Dashboard → Products → Click product
- Look in "Prices" section
- Each price has its own ID (prcp_...)
- Don't use the Product ID (prod_...)

---

## Need Help?

Check the console (F12 in browser) for detailed error messages after restarting the server.
