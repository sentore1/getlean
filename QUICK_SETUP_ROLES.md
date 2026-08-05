# Quick Setup Guide - Role-Based Dashboards

## Step 1: Run the Migration SQL
1. Open Supabase Dashboard
2. Go to **SQL Editor**
3. Copy and paste everything from `supabase-migration-roles.sql`
4. Click **Run**

This will add:
- `user_profiles` table (stores user roles)
- `coach_assignments` table (links coaches to trainees)
- All necessary security policies
- Automatic profile creation for new users
- Profiles for all existing users (default: trainee)

## Step 2: Make Yourself Admin
1. In Supabase SQL Editor, find your user ID:
```sql
SELECT id, email FROM auth.users;
```

2. Copy your user ID and run:
```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE id = 'paste-your-user-id-here';
```

## Step 3: Test It
1. Log out and log back in
2. You should now see the **Admin Dashboard** with:
   - User management table
   - System statistics
   - Ability to change user roles

## That's It! 🎉

### What You Get:

**3 Different Dashboards:**
- **Admin** - Manage all users and change roles
- **Coach** - View assigned trainees and their progress
- **Trainee** - Personal fitness tracking (original dashboard)

### Managing Roles:
- Log in as admin
- Go to dashboard
- Use the dropdown in the User Management table to change anyone's role

### Assigning Trainees to Coaches:
```sql
INSERT INTO coach_assignments (coach_id, trainee_id)
VALUES ('coach-user-id', 'trainee-user-id');
```

Or build this feature into your admin dashboard later!
