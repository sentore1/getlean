# Role-Based Dashboard Setup Guide

## Overview
Your application now has three distinct dashboard types based on user roles:
- **Admin Dashboard** - Full system management and user role control
- **Coach Dashboard** - Manage assigned trainees and track their progress
- **Trainee Dashboard** - Personal fitness tracking and workout management

## Database Setup

### 1. Run the Updated Schema
Execute the updated `supabase-schema.sql` file in your Supabase SQL Editor. This will:
- Create the `user_profiles` table with role support
- Create the `coach_assignments` table for coach-trainee relationships
- Set up Row Level Security (RLS) policies for role-based access
- Create a trigger to automatically create profiles for new users

### 2. Database Tables Created
- `user_profiles` - Stores user roles (admin, coach, trainee)
- `coach_assignments` - Links coaches to their trainees
- `workouts` - Existing workout tracking (with new RLS for coaches)
- `meals` - Existing nutrition tracking (with new RLS for coaches)
- `chat_history` - Existing AI chat history

## User Roles

### Default Role
- All new users are automatically assigned the **trainee** role

### Role Types

#### Trainee (Default)
- Access to personal dashboard
- Track workouts and nutrition
- View personal progress and AI insights
- Log meals and exercises

#### Coach
- View all assigned trainees
- Track trainee progress
- Create workout plans
- Send messages to trainees
- Cannot access admin functions

#### Admin
- Full system access
- Manage all users
- Change user roles
- View system statistics
- Export data
- Manage coach-trainee assignments

## Setting Up Roles

### Method 1: Through Admin Dashboard (Recommended)
1. Manually set your first admin user in Supabase:
   ```sql
   UPDATE user_profiles 
   SET role = 'admin' 
   WHERE id = 'your-user-id-here';
   ```

2. Log in as admin
3. Use the User Management table to change roles for other users

### Method 2: Direct Database Update
In Supabase SQL Editor:
```sql
-- Make a user an admin
UPDATE user_profiles 
SET role = 'admin' 
WHERE id = 'user-uuid-here';

-- Make a user a coach
UPDATE user_profiles 
SET role = 'coach' 
WHERE id = 'user-uuid-here';

-- Make a user a trainee (default)
UPDATE user_profiles 
SET role = 'trainee' 
WHERE id = 'user-uuid-here';
```

### Method 3: Get User ID
To find a user's ID:
```sql
SELECT id, email FROM auth.users;
```

Or from user_profiles:
```sql
SELECT id, full_name, role FROM user_profiles;
```

## Assigning Trainees to Coaches

### As Admin
Use the admin dashboard (future feature) or SQL:
```sql
INSERT INTO coach_assignments (coach_id, trainee_id)
VALUES ('coach-uuid', 'trainee-uuid');
```

### View Assignments
```sql
SELECT 
  c.full_name as coach_name,
  t.full_name as trainee_name,
  ca.assigned_at
FROM coach_assignments ca
JOIN user_profiles c ON c.id = ca.coach_id
JOIN user_profiles t ON t.id = ca.trainee_id;
```

## Dashboard Features

### Admin Dashboard
- **User Management Table**: Change any user's role with dropdown
- **Statistics**: Total users, coaches, trainees, workouts
- **System Overview**: Recent activity and metrics
- **Quick Actions**: Export data, view logs, manage subscriptions

### Coach Dashboard
- **Trainee List**: All assigned trainees with last workout dates
- **Statistics**: Total trainees, active count, completion rates
- **Quick Actions**: Create workout plans, send messages
- **Progress Tracking**: View individual trainee progress

### Trainee Dashboard
- **Personal Stats**: Workouts, calories, meals, streaks
- **AI Insights**: Personalized progress analysis
- **Quick Actions**: Start workout, log meals
- **Weekly Progress**: Visual charts and trends

## Security Features

### Row Level Security (RLS)
- Trainees can only see their own data
- Coaches can see data for assigned trainees
- Admins can see all data
- All policies are enforced at the database level

### Automatic Profile Creation
- New users automatically get a `trainee` role
- Profile created via database trigger on signup
- No manual intervention needed for new users

## Testing Roles

### Create Test Users
1. Sign up 3 different accounts
2. Make one admin (via SQL)
3. Make one coach (via SQL or admin dashboard)
4. Keep one as trainee (default)
5. As admin, assign the trainee to the coach
6. Test each dashboard's functionality

### Verify Access Control
1. Log in as trainee - should only see personal data
2. Log in as coach - should see assigned trainees
3. Log in as admin - should see all users and management options

## Troubleshooting

### User Can't Access Dashboard
- Check if user_profiles entry exists
- Verify role is set correctly
- Check browser console for errors

### Coach Can't See Trainees
- Verify coach_assignments table has entries
- Check coach_id matches the logged-in user
- Ensure RLS policies are active

### Profile Not Created on Signup
- Verify the trigger exists: `on_auth_user_created`
- Check if function `handle_new_user()` exists
- Manually create profile if needed

## Next Steps

1. **Run the schema update** in Supabase SQL Editor
2. **Set your first admin** using SQL
3. **Test all three dashboards** by creating users and assigning roles
4. **Assign trainees to coaches** using SQL or future admin UI
5. **Customize dashboards** based on your specific needs

## Support

For issues:
- Check Supabase logs for database errors
- Verify RLS policies are active
- Ensure environment variables are set
- Check browser console for frontend errors
