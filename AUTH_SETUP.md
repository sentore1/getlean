# Authentication Setup Guide

## Overview
Your GET LEARN website now has a complete authentication system using Supabase. Users can sign up and sign in using either **email** or **phone number**.

## Features

### Sign Up Page (`/signup`)
- Email or phone number registration
- Password confirmation
- Full name collection
- Automatic user profile creation in Supabase
- Success message and redirect to sign-in

### Sign In Page (`/signin`)
- Email or phone number login
- Password authentication
- Automatic redirect to dashboard after successful login
- Error handling for invalid credentials

### User Icon Integration
- Click the **User icon** in the navbar to access sign-in
- If not logged in, Dashboard button redirects to sign-in
- Once logged in, Dashboard button shows your dashboard

## How It Works

### 1. Authentication Flow
```
User clicks User Icon → Sign In Page → Enter Credentials → Authenticated → Dashboard
```

### 2. Sign Up Flow
```
Sign Up Page → Choose Email/Phone → Enter Details → Create Account → Sign In Page
```

### 3. Dashboard Access
- **Not Logged In**: Dashboard button redirects to sign-in
- **Logged In**: Dashboard button toggles dashboard view

## Supabase Configuration Required

### Enable Email Authentication
1. Go to your Supabase dashboard
2. Navigate to **Authentication** → **Providers**
3. Enable **Email** provider
4. Configure email templates (optional)

### Enable Phone Authentication
1. Go to **Authentication** → **Providers**
2. Enable **Phone** provider
3. Add a phone provider (Twilio, MessageBird, etc.)
4. Configure SMS templates

### Important Notes

#### Phone Number Format
- Phone numbers must include the country code
- Example: `+1234567890` (US number with +1)
- Without country code, authentication will fail

#### Email Confirmation
- By default, Supabase requires email confirmation
- To disable: Go to **Authentication** → **Settings** → Disable "Enable email confirmations"
- For testing, disable email confirmations

#### Password Requirements
- Minimum 6 characters
- Passwords must match during sign-up

## Testing the Authentication

### Test Sign Up
1. Click the User icon in navbar
2. Click "Sign Up"
3. Choose Email or Phone
4. Fill in the form:
   - Full Name: Test User
   - Email: test@example.com (or phone +1234567890)
   - Password: testpass123
   - Confirm Password: testpass123
5. Click "Sign Up"
6. You should see success message

### Test Sign In
1. Go to Sign In page
2. Choose Email or Phone (match what you used for sign-up)
3. Enter credentials
4. Click "Sign In"
5. You should be redirected to homepage
6. Click Dashboard to see your dashboard

### Test Dashboard Protection
1. While logged out, click "Dashboard" button
2. Should redirect to sign-in page
3. After logging in, click "Dashboard"
4. Should show dashboard

## User Data Storage

User information is stored in Supabase:
- `auth.users` table: Core authentication data
- `user_metadata`: Stores `full_name` field
- Access user data: `supabase.auth.getUser()`

## Authentication State Management

The app automatically:
- Checks authentication on page load
- Listens for auth state changes (login/logout)
- Updates UI based on authentication status
- Persists sessions across page refreshes

## Logout Functionality (To Add)

To add logout, you can add a button in the Dashboard or Navbar:

```javascript
const handleLogout = async () => {
  await supabase.auth.signOut()
  navigate('/')
}
```

## Troubleshooting

### "Invalid login credentials"
- Check that email/phone and password are correct
- Verify account was created successfully
- Check Supabase auth users table

### Phone authentication not working
- Verify phone provider is configured in Supabase
- Check phone number includes country code
- Verify SMS credits are available

### Email confirmation required
- Check email inbox (and spam) for confirmation link
- Or disable email confirmation in Supabase settings

### User not redirecting to dashboard
- Check browser console for errors
- Verify Supabase credentials in `.env.local`
- Check that `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct

## Next Steps

1. **Fix Supabase URL**: Update `.env.local` with correct Supabase URL
2. **Test Authentication**: Create a test account
3. **Add Logout**: Add logout button in Dashboard/Navbar
4. **Add Password Reset**: Create forgot password flow
5. **Profile Management**: Allow users to update their profile

## Security Notes

- Never commit `.env.local` to git
- Use Supabase Row Level Security (RLS) policies
- Validate user input on both client and server
- Use HTTPS in production
- Implement rate limiting for auth endpoints
