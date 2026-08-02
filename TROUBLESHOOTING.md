# LuxeFit Troubleshooting Guide

Common issues and their solutions.

## Installation Issues

### ❌ "npm install" fails

**Symptoms**: Errors during dependency installation

**Solutions**:
1. Delete `node_modules` folder and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Clear npm cache:
   ```bash
   npm cache clean --force
   npm install
   ```

3. Check Node version (need 18+):
   ```bash
   node --version
   ```
   Update if needed: https://nodejs.org

4. Try with legacy peer deps:
   ```bash
   npm install --legacy-peer-deps
   ```

## Environment Variable Issues

### ❌ "Invalid API key" or API errors

**Symptoms**: 401 errors, "unauthorized" messages

**Solutions**:
1. **Check .env file exists** in root directory (same level as package.json)

2. **Verify formatting** (no spaces around =):
   ```bash
   # ❌ WRONG
   VITE_SUPABASE_URL = https://xxx.supabase.co
   
   # ✅ CORRECT
   VITE_SUPABASE_URL=https://xxx.supabase.co
   ```

3. **Verify all keys present**:
   ```bash
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...
   VITE_GROQ_API_KEY=gsk_...
   VITE_APP_NAME=LuxeFit
   ```

4. **Restart dev server** after changing .env:
   ```bash
   # Ctrl+C to stop
   npm run dev
   ```

5. **Check keys are correct**:
   - Supabase: Settings → API → Copy URL and anon key
   - Groq: Console → API Keys → Create new key

### ❌ ".env file not loading"

**Symptoms**: Environment variables are undefined

**Solutions**:
1. Ensure `.env` is in root directory (not in src/)
2. Restart dev server completely
3. Check file is named exactly `.env` (not `.env.txt`)
4. On Windows, enable "View file extensions" to verify

## Supabase Issues

### ❌ "Failed to fetch from Supabase"

**Symptoms**: Network errors, CORS errors, timeout

**Solutions**:
1. **Verify tables exist**:
   - Go to Supabase dashboard
   - Click "Table Editor" in sidebar
   - Should see: workouts, meals, chat_history

2. **Run SQL schema** if tables missing:
   - SQL Editor → New Query
   - Paste contents from `supabase-schema.sql`
   - Click "Run"

3. **Check API credentials**:
   - Settings → API
   - Verify URL and anon key match your `.env`

4. **Test connection**:
   ```javascript
   // In browser console on localhost:3000
   console.log(import.meta.env.VITE_SUPABASE_URL)
   // Should show your URL, not undefined
   ```

### ❌ "Row Level Security policy violation"

**Symptoms**: Can't insert/read data, "permission denied"

**Solutions**:
1. **Verify RLS policies exist**:
   - Authentication → Policies
   - Each table should have SELECT, INSERT, UPDATE, DELETE policies

2. **Re-run policy SQL**:
   ```sql
   -- Run in SQL Editor
   CREATE POLICY "Users can access own workouts" 
   ON workouts FOR ALL 
   USING (auth.uid() = user_id);
   ```

3. **Check user is authenticated**:
   ```javascript
   // In browser console
   const { data } = await supabase.auth.getUser()
   console.log(data.user) // Should show user object
   ```

## Groq AI Issues

### ❌ "Groq API Error" in chat

**Symptoms**: AI chatbot doesn't respond, error messages

**Solutions**:
1. **Verify API key**:
   - Go to https://console.groq.com/keys
   - Check key is active (not revoked)
   - Copy fresh key if needed

2. **Check quota/credits**:
   - Groq Console → Usage
   - Free tier has limits - may need to wait or upgrade

3. **Test API key**:
   ```javascript
   // In browser console
   console.log(import.meta.env.VITE_GROQ_API_KEY)
   // Should start with "gsk_"
   ```

4. **Rate limiting**:
   - Wait 60 seconds and try again
   - Free tier has rate limits

### ❌ "CORS error with Groq"

**Symptoms**: Browser blocks Groq requests

**Note**: This is expected in development with `dangerouslyAllowBrowser: true`

**For production**:
- Create backend API proxy
- Don't call Groq directly from frontend

## Development Server Issues

### ❌ "Port 3000 already in use"

**Symptoms**: EADDRINUSE error when running `npm run dev`

**Solutions**:
1. **Kill process on port 3000**:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID_NUMBER> /F
   
   # Mac/Linux
   lsof -ti:3000 | xargs kill -9
   ```

2. **Use different port**:
   Edit `vite.config.js`:
   ```javascript
   server: {
     port: 3001, // Changed from 3000
     open: true
   }
   ```

### ❌ "Module not found" errors

**Symptoms**: Import errors, missing packages

**Solutions**:
1. **Reinstall dependencies**:
   ```bash
   npm install
   ```

2. **Check package.json** has all dependencies:
   - @supabase/supabase-js
   - react
   - react-dom
   - react-router-dom
   - groq-sdk
   - lucide-react

3. **Clear cache and reinstall**:
   ```bash
   rm -rf node_modules .vite
   npm install
   ```

### ❌ "Tailwind styles not loading"

**Symptoms**: No styling, plain HTML

**Solutions**:
1. **Verify tailwind.config.js exists** with correct content paths

2. **Check index.css imports**:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

3. **Verify index.css is imported** in main.jsx:
   ```javascript
   import './index.css'
   ```

4. **Restart dev server**:
   ```bash
   # Ctrl+C, then
   npm run dev
   ```

## Build Issues

### ❌ "Build fails" when running `npm run build`

**Symptoms**: Build errors, type errors

**Solutions**:
1. **Check for console errors** first:
   - Fix any errors in dev mode first
   - Build won't work if code has errors

2. **Clear dist folder**:
   ```bash
   rm -rf dist
   npm run build
   ```

3. **Check TypeScript errors** (if using TypeScript):
   - Fix type errors before building

## Browser Issues

### ❌ "White screen" in browser

**Symptoms**: Nothing renders, blank page

**Solutions**:
1. **Check browser console** (F12):
   - Look for red error messages
   - Fix errors shown

2. **Hard refresh**:
   - Ctrl+Shift+R (Windows/Linux)
   - Cmd+Shift+R (Mac)

3. **Clear browser cache**:
   - Settings → Privacy → Clear browsing data

4. **Try incognito/private mode**:
   - Rules out extension conflicts

### ❌ "Hydration errors" or React warnings

**Symptoms**: Console warnings about hydration

**Solutions**:
1. **Check for server/client mismatches**:
   - Date/time rendering
   - Random IDs
   - Browser-only APIs

2. **Ensure unique keys** in lists:
   ```javascript
   // ✅ Good
   {items.map((item, index) => <div key={item.id}>...</div>)}
   
   // ❌ Bad
   {items.map((item, index) => <div key={index}>...</div>)}
   ```

## Performance Issues

### ❌ "Slow loading" or laggy UI

**Symptoms**: App feels slow, delayed responses

**Solutions**:
1. **Check network tab** (F12 → Network):
   - Look for slow API calls
   - Optimize database queries

2. **Reduce API calls**:
   - Add loading states
   - Implement pagination
   - Cache responses

3. **Optimize images**:
   - Use WebP format
   - Compress images
   - Lazy load images

## Database Issues

### ❌ "Data not saving"

**Symptoms**: Forms submit but data doesn't persist

**Solutions**:
1. **Check browser console** for errors

2. **Verify user is authenticated**:
   ```javascript
   const user = await getCurrentUser()
   console.log(user) // Should not be null
   ```

3. **Check Supabase logs**:
   - Dashboard → Logs → API logs
   - Look for errors

4. **Verify RLS policies** allow INSERT:
   ```sql
   CREATE POLICY "Users can insert own workouts" 
   ON workouts FOR INSERT 
   WITH CHECK (auth.uid() = user_id);
   ```

## Git Issues

### ❌ ".env file committed to git"

**Symptoms**: API keys exposed in repository

**⚠️ CRITICAL - Act immediately**:

1. **Remove from git history**:
   ```bash
   git rm --cached .env
   git commit -m "Remove .env from repo"
   ```

2. **Verify .gitignore** includes .env:
   ```
   # .gitignore should have:
   .env
   .env.local
   .env.production
   ```

3. **Rotate all API keys immediately**:
   - Supabase: Settings → API → Regenerate keys
   - Groq: Console → Revoke key → Create new

4. **Never commit** .env again:
   - Only commit .env.example

## Still Having Issues?

### Debug Checklist

- [ ] Node.js version 18 or higher?
- [ ] All dependencies installed (`npm install`)?
- [ ] `.env` file exists in root directory?
- [ ] All environment variables are set correctly?
- [ ] Supabase tables created?
- [ ] API keys are valid and active?
- [ ] Dev server restarted after .env changes?
- [ ] Browser console checked for errors?
- [ ] Network tab checked for failed requests?

### Getting Help

1. **Check error message carefully**:
   - Read the full error
   - Google the specific error
   - Check Stack Overflow

2. **Search Docs**:
   - [Supabase Docs](https://supabase.com/docs)
   - [Groq Docs](https://console.groq.com/docs)
   - [React Docs](https://react.dev)

3. **Community Support**:
   - Supabase Discord
   - React community forums
   - GitHub issues (if using open source)

### Clean Slate Reset

If all else fails, start fresh:

```bash
# Backup your .env file first!
cp .env .env.backup

# Delete everything except source
rm -rf node_modules dist .vite package-lock.json

# Reinstall
npm install

# Restore .env
cp .env.backup .env

# Start fresh
npm run dev
```

## Pro Tips

✅ **Always check browser console first** - most errors show there  
✅ **Restart dev server** after .env changes  
✅ **Use browser DevTools Network tab** to debug API issues  
✅ **Check Supabase Dashboard logs** for backend errors  
✅ **Keep API keys secure** - never commit to git  
✅ **Read error messages fully** - they usually tell you what's wrong  

Good luck! 🚀
