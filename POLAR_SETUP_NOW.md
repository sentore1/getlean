# 🚀 Get Your Polar Organization ID - Quick Guide

## The Error You're Seeing:
```
Failed to start checkout: Polar organization ID is not configured. 
Please check your .env.local file.
```

## Solution: Get Your Organization ID

### Step 1: Go to Polar Dashboard
Open this link: **https://polar.sh/dashboard**

### Step 2: Find Your Organization ID

#### Option A - From URL:
1. Look at your browser URL when you're in the dashboard
2. It should look like: `https://polar.sh/<YOUR_ORG_NAME>`
3. The organization name in the URL is what you need

#### Option B - From Settings:
1. Click on your **organization name** in the top left corner
2. Click **Settings** (gear icon)
3. Go to **General** tab
4. Look for **Organization ID** or **Organization Slug**
5. Copy the value

### Step 3: Update Your .env.local File

1. Open `c:\learn\.env.local`
2. Find this line:
   ```
   VITE_POLAR_ORGANIZATION_ID=
   ```
3. Add your organization ID (or slug):
   ```
   VITE_POLAR_ORGANIZATION_ID=your-org-name
   ```
   
   **Example:**
   ```
   VITE_POLAR_ORGANIZATION_ID=luxefit
   ```
   OR (if it's a UUID format):
   ```
   VITE_POLAR_ORGANIZATION_ID=123e4567-e89b-12d3-a456-426614174000
   ```

### Step 4: Get a New Access Token (Current One is Invalid)

1. Go to https://polar.sh/dashboard
2. Click your profile picture → **Settings**
3. Go to **API** or **Access Tokens**
4. Click **Create Token** or **Generate New Token**
5. Give it a name like "LuxeFit App"
6. Select permissions: `read:products`, `write:checkouts`
7. Copy the token
8. Replace in `.env.local`:
   ```
   VITE_POLAR_ACCESS_TOKEN=your_new_token_here
   ```

### Step 5: Create Products (Required!)

1. In Polar dashboard, go to **Products**
2. Click **Create Product**
3. Create at least one subscription product:
   - Name: "Elite Training" (or whatever you want)
   - Price: $29/month
   - Type: Subscription
   - Click **Save**
4. Copy the **Product Price ID** (looks like `prcp_xxxxx`)

### Step 6: Restart Dev Server

**IMPORTANT:** Environment variables only load on startup!

```bash
# Stop the server (Ctrl+C in terminal)
# Then start again:
npm run dev
```

---

## Don't Have Polar Account Setup Yet?

### Create Polar Account:
1. Go to https://polar.sh
2. Sign up for free
3. Create an organization
4. Follow steps above

---

## Testing Without Polar (Temporary)

If you want to skip Polar for now and just test the app, I can create a mock payment flow. Let me know!
