# Video Assets

## Hero Video

Place your "Woman Running in a Flower Field" video here.

### Required File
- **Filename**: `woman-running-flower-field.mp4`
- **Location**: `/public/videos/woman-running-flower-field.mp4`

### Video Specifications (Recommended)

**Resolution**: 
- 1920x1080 (Full HD) or higher
- 4K (3840x2160) for ultra-sharp quality

**Format**: 
- MP4 (H.264 codec)
- WebM (VP9 codec) as alternative

**File Size**: 
- Keep under 10MB for fast loading
- Use compression tools like HandBrake

**Duration**: 
- 10-30 seconds loop works best
- Video will loop automatically

### How to Add Your Video

1. **Download your video** (Woman Running in Flower Field)

2. **Optimize the video** (optional but recommended):
   - Use online tools like:
     - https://www.freeconvert.com/video-compressor
     - https://www.videosmaller.com
   - Target: 1920x1080, ~5-8MB

3. **Place the file here**:
   ```
   public/
   └── videos/
       └── woman-running-flower-field.mp4
   ```

4. **Restart your dev server**:
   ```bash
   npm run dev
   ```

### Alternative: Use a URL

If you have the video hosted online, edit `src/components/Hero.jsx`:

```jsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-full object-cover"
>
  <source src="https://your-video-url.com/video.mp4" type="video/mp4" />
</video>
```

### Free Stock Video Sources

If you need a similar video:
- **Pexels**: https://www.pexels.com/search/videos/woman%20running%20field/
- **Pixabay**: https://pixabay.com/videos/search/woman%20running/
- **Unsplash (Images)**: https://unsplash.com/s/photos/woman-running-field

### Current Setup

The hero section currently:
- ✅ Has video background support
- ✅ Auto-plays and loops
- ✅ Muted (required for autoplay)
- ✅ Has fallback poster image
- ✅ Includes gradient overlay for text readability
- ✅ Optimized for performance

### Troubleshooting

**Video not showing?**
1. Check filename matches exactly: `woman-running-flower-field.mp4`
2. Verify file is in `public/videos/` folder
3. Restart dev server
4. Check browser console for errors

**Video too large/slow?**
1. Compress the video (target 5-10MB)
2. Lower resolution to 1280x720
3. Use online compression tools

**Video not looping?**
- The `loop` attribute is already set
- Check video isn't corrupted

**Video has sound?**
- The `muted` attribute is set (required for autoplay)
- Videos must be muted to autoplay in browsers

### Performance Tips

✅ **Do**:
- Keep video under 10MB
- Use MP4 format (best compatibility)
- Compress without losing too much quality
- Test on mobile devices

❌ **Don't**:
- Use videos over 20MB (slow loading)
- Forget to optimize for mobile
- Use videos with audio (won't autoplay)
- Use very long videos (>60 seconds)

---

**Need help?** Check TROUBLESHOOTING.md in the project root.
