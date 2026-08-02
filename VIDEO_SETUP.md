# 🎥 Hero Video Setup Guide

Your hero section now has a beautiful video background! Here's how to add your "Woman Running in a Flower Field" video.

## Quick Setup (3 Steps)

### Step 1: Get Your Video

**Option A - You already have the video:**
- Make sure it's in MP4 format
- Recommended: compress to 5-10MB for fast loading

**Option B - Download a free stock video:**
- Pexels: https://www.pexels.com/video/a-woman-in-a-dress-running-through-a-field-of-flowers-8646933/
- Pixabay: https://pixabay.com/videos/woman-running-flower-field-nature-12345/
- Search: "woman running flower field"

### Step 2: Place Your Video

1. **Create the videos folder** (if it doesn't exist):
   ```
   public/
   └── videos/
   ```

2. **Add your video file**:
   ```
   public/
   └── videos/
       └── woman-running-flower-field.mp4
   ```

3. **Exact filename required**: `woman-running-flower-field.mp4`

### Step 3: Launch & Enjoy!

```bash
npm run dev
```

Open http://localhost:3000 and see your video!

## What Changed?

✅ **Video background** on hero section  
✅ **Auto-plays and loops** smoothly  
✅ **Elegant overlay** for text readability  
✅ **White text styling** that pops against the video  
✅ **Frosted glass effect** on category pills  
✅ **Fallback image** if video doesn't load  

## Alternative: Use an Online Video

Don't want to download? Use a URL instead!

Edit `src/components/Hero.jsx` line ~10:

```jsx
<source src="https://example.com/your-video.mp4" type="video/mp4" />
```

Replace with your video URL.

## Video Requirements

### Optimal Settings
- **Format**: MP4 (H.264 codec)
- **Resolution**: 1920x1080 (Full HD)
- **File Size**: 5-10MB (compressed)
- **Duration**: 10-30 seconds
- **Aspect Ratio**: 16:9

### Compression Tools

**Online (Free)**:
- https://www.freeconvert.com/video-compressor
- https://www.videosmaller.com
- https://www.clideo.com/compress-video

**Desktop Software**:
- HandBrake (free, powerful)
- VLC Media Player
- Adobe Media Encoder

### Compression Settings
- Resolution: 1920x1080
- Bitrate: 2-4 Mbps
- Format: MP4 (H.264)
- Frame rate: 30 fps

## Testing Checklist

After adding your video:

- [ ] Video plays automatically
- [ ] Video loops seamlessly
- [ ] No audio plays (muted)
- [ ] Text is readable over video
- [ ] Video loads reasonably fast (< 5 seconds)
- [ ] Works on mobile devices
- [ ] Fallback image shows if video fails

## Mobile Optimization

The video will work on mobile, but consider:

1. **File size** - Keep under 10MB for mobile data
2. **Loading time** - Test on slower connections
3. **Battery usage** - Videos consume more power
4. **Alternative**: Show static image on mobile

To show image on mobile only, edit `src/components/Hero.jsx`:

```jsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="hidden md:block w-full h-full object-cover"
>
  ...
</video>

{/* Mobile Image */}
<img 
  src="/images/woman-running-field.jpg"
  alt="Woman running in flower field"
  className="block md:hidden w-full h-full object-cover"
/>
```

## Troubleshooting

### Video Not Showing?

**Check 1: File location**
```
✅ public/videos/woman-running-flower-field.mp4
❌ src/videos/woman-running-flower-field.mp4
❌ public/woman-running-flower-field.mp4
```

**Check 2: Filename**
- Must be exactly: `woman-running-flower-field.mp4`
- Case sensitive on some systems
- No spaces in filename

**Check 3: File format**
- Must be MP4 format
- If you have .mov or .avi, convert to MP4

**Check 4: Browser console**
- Press F12
- Check for error messages
- Look for 404 errors

### Video Too Slow?

1. **Compress the video**:
   - Use online tool
   - Target 5-8MB file size
   - Lower resolution to 1280x720 if needed

2. **Add loading state**:
   ```jsx
   <video onLoadedData={() => console.log('Video loaded!')}>
   ```

3. **Preload hint**:
   ```jsx
   <video preload="auto">
   ```

### Video Not Looping?

Check that these attributes are present:
```jsx
<video loop autoPlay muted playsInline>
```

### Video Playing But Text Hard to Read?

The gradient overlay can be adjusted in `src/components/Hero.jsx`:

```jsx
{/* Make overlay darker */}
<div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-white"></div>
```

Increase `/60` and `/40` values for darker overlay.

## Advanced Customization

### Multiple Video Formats (Better Browser Support)

```jsx
<video ...>
  <source src="/videos/woman-running.mp4" type="video/mp4" />
  <source src="/videos/woman-running.webm" type="video/webm" />
  Your browser does not support video.
</video>
```

### Poster Image (Shows Before Video Loads)

```jsx
<video
  poster="/images/video-poster.jpg"
  ...
>
```

### Different Videos for Mobile/Desktop

```jsx
<video className="hidden md:block ...">
  <source src="/videos/high-quality-desktop.mp4" />
</video>

<video className="block md:hidden ...">
  <source src="/videos/mobile-optimized.mp4" />
</video>
```

## Example Free Video URLs

You can use these directly while testing:

**Nature/Fitness Videos** (from Pexels):
```
https://player.vimeo.com/external/[video-id].hd.mp4
```

Search on Pexels for "woman running field" and use the download URL.

## Design Notes

The video background now features:
- **Elegant gradient overlay** (dark at top, fades to white)
- **White text** for contrast against video
- **Frosted glass buttons** with backdrop blur
- **Smooth transitions** on interactive elements
- **Professional look** matching luxury brands

## Next Steps

1. ✅ Add your video file
2. ✅ Test the page loads smoothly
3. ✅ Check mobile responsiveness
4. ✅ Adjust overlay darkness if needed
5. ✅ Optimize video file size

**Questions?** Check the comments in `src/components/Hero.jsx` or see TROUBLESHOOTING.md

---

Enjoy your stunning video hero section! 🎥✨
