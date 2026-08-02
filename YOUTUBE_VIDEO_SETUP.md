# 🎥 YouTube Video Background Setup

How to use "Black girl running peaceful in the field full of flowers" YouTube video in your hero section.

## Quick Setup (3 Steps)

### Step 1: Get the YouTube Video ID

From your YouTube link, extract the video ID:

**YouTube URL formats:**
- `https://www.youtube.com/watch?v=ABC123XYZ` → Video ID: `ABC123XYZ`
- `https://youtu.be/ABC123XYZ` → Video ID: `ABC123XYZ`

**For your video**: "Black girl running peaceful in the field full of flowers"
1. Go to the YouTube video
2. Copy the URL from the address bar
3. Extract the ID after `watch?v=` or after `youtu.be/`

### Step 2: Update the Hero Component

Open `src/components/Hero.jsx` and find line ~20:

```jsx
src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=YOUR_VIDEO_ID"
```

**Replace `YOUR_VIDEO_ID` (appears TWICE) with your actual video ID:**

Example:
```jsx
src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=dQw4w9WgXcQ"
```

### Step 3: Launch and Test

```bash
npm run dev
```

Open http://localhost:3000 - Your YouTube video will play as background!

## ⚠️ Important Notes

### YouTube Embed Limitations

**Pros:**
- ✅ No file download needed
- ✅ Always updated if video changes
- ✅ No storage space used
- ✅ Automatically compressed

**Cons:**
- ❌ Requires internet connection
- ❌ May show YouTube branding briefly
- ❌ Can be slower than local video
- ❌ Subject to YouTube's availability

### Autoplay Requirements

YouTube videos will autoplay ONLY if:
- ✅ Video is muted (already set)
- ✅ User has not disabled autoplay in browser
- ✅ Internet connection is stable

## Alternative: Download the YouTube Video

For better performance and reliability, download the video:

### Option A: Use Online Downloader (Recommended)

1. **Go to a YouTube downloader:**
   - https://yt1s.com
   - https://y2mate.com
   - https://ytmp3.cc

2. **Paste your YouTube URL**

3. **Download as MP4** (1080p or 720p)

4. **Place in project:**
   ```
   public/
   └── videos/
       └── woman-running-flower-field.mp4
   ```

5. **Update Hero.jsx to use local video:**

```jsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-full object-cover"
>
  <source src="/videos/woman-running-flower-field.mp4" type="video/mp4" />
</video>
```

### Option B: Use yt-dlp (Technical)

If you have yt-dlp installed:

```bash
yt-dlp -f "best[height<=1080]" -o "public/videos/woman-running-flower-field.mp4" "YOUR_YOUTUBE_URL"
```

## YouTube Embed Parameters Explained

Current settings in Hero.jsx:

- `autoplay=1` - Start playing automatically
- `mute=1` - Start muted (required for autoplay)
- `loop=1` - Loop the video
- `controls=0` - Hide player controls
- `showinfo=0` - Hide video title (deprecated but doesn't hurt)
- `rel=0` - Don't show related videos at end
- `modestbranding=1` - Minimal YouTube branding
- `playlist=VIDEO_ID` - Required for looping (same as video ID)

## Troubleshooting

### Video Not Playing?

**Issue 1: "YOUR_VIDEO_ID" still in URL**
- Solution: Replace BOTH instances with actual video ID

**Issue 2: Video shows but doesn't autoplay**
- Solution: Check browser console for autoplay restrictions
- YouTube may block autoplay on some browsers
- Download video locally for guaranteed autoplay

**Issue 3: YouTube logo/controls visible**
- This is normal for YouTube embeds
- For cleaner look, download the video

**Issue 4: Video doesn't loop**
- Make sure `playlist=VIDEO_ID` matches the video ID
- Both must be the same for looping to work

**Issue 5: Copyright/Blocked Video**
- Video may not be embeddable
- Check if video allows embedding in YouTube settings
- Download the video if embedding is restricted

### Find Video ID from Different URLs

**Standard YouTube:**
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
                                  ^^^^^^^^^^^
                                  Video ID
```

**Short YouTube:**
```
https://youtu.be/dQw4w9WgXcQ
                 ^^^^^^^^^^^
                 Video ID
```

**Mobile YouTube:**
```
https://m.youtube.com/watch?v=dQw4w9WgXcQ
                              ^^^^^^^^^^^
                              Video ID
```

**Embedded YouTube:**
```
https://www.youtube.com/embed/dQw4w9WgXcQ
                              ^^^^^^^^^^^
                              Video ID
```

## Performance Comparison

### YouTube Embed
- **Speed**: Slower (external resource)
- **Quality**: Depends on user's internet
- **Reliability**: Depends on YouTube availability
- **Size**: N/A (streamed)
- **Best for**: Quick testing, prototype

### Downloaded Video (MP4)
- **Speed**: Fast (local file)
- **Quality**: Consistent
- **Reliability**: Always works offline
- **Size**: 5-20MB
- **Best for**: Production, final site

## Recommended Approach

For **development/testing**:
- ✅ Use YouTube embed (quick setup)

For **production/deployment**:
- ✅ Download the video
- ✅ Compress to 5-10MB
- ✅ Host locally in public/videos/

## How to Switch from YouTube to Local

Once you download the video:

1. Place video in `public/videos/woman-running-flower-field.mp4`

2. Update `src/components/Hero.jsx`:

**Replace the iframe section (lines ~16-31) with:**

```jsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-full object-cover"
  poster="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop"
>
  <source src="/videos/woman-running-flower-field.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
```

## Mobile Considerations

YouTube embeds can be heavy on mobile:
- Consider loading static image on mobile
- Or use lower quality video
- Test on actual mobile devices

**Mobile fallback example:**

```jsx
{/* Desktop: YouTube video */}
<iframe className="hidden md:block ..." />

{/* Mobile: Static image */}
<img 
  src="https://your-image-url.jpg"
  className="block md:hidden w-full h-full object-cover"
  alt="Woman running in flower field"
/>
```

## Copyright Notice

⚠️ **Important**: 
- Ensure you have rights to use the video
- YouTube videos may be copyrighted
- For commercial use, use royalty-free videos
- Check video's license on YouTube

**Alternative free stock videos:**
- Pexels: https://pexels.com/videos
- Pixabay: https://pixabay.com/videos
- Coverr: https://coverr.co

## Quick Reference

**File**: `src/components/Hero.jsx`  
**Line to edit**: ~20  
**Replace**: `YOUR_VIDEO_ID` (appears twice)  
**With**: Your actual YouTube video ID  

**Format**: 
```
https://www.youtube.com/embed/[VIDEO_ID]?params&playlist=[VIDEO_ID]
```

---

**Questions?** Check TROUBLESHOOTING.md for more help.

**Ready to launch?** Just replace the video ID and run `npm run dev`! 🚀
