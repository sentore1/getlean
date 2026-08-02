# 🎥 Add Your Cinematic Fitness Video to Hero Section

Quick guide to add "Sony A7IV Cinematic FITNESS VIDEO" or any YouTube fitness video.

## 🚀 2-Minute Setup

### Method 1: Use YouTube Video (Easiest)

**Step 1: Get Your Video ID**

Go to the YouTube video page and look at the URL:

```
https://www.youtube.com/watch?v=Xk7h1H-HQ8g
                                  ^^^^^^^^^^^^
                                  This is your Video ID
```

**Step 2: Add to Your Site**

Open `src/components/Hero.jsx` and find line 32:

```jsx
src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=YOUR_VIDEO_ID"
```

Replace **YOUR_VIDEO_ID** with your actual video ID (appears TWICE):

```jsx
src="https://www.youtube.com/embed/Xk7h1H-HQ8g?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=Xk7h1H-HQ8g"
```

**Step 3: Launch**

```bash
npm run dev
```

Done! Your video will play as background! 🎉

---

### Method 2: Download Video (Best Performance)

For faster loading and offline capability:

**Step 1: Download the Video**

Use a YouTube downloader:
- https://yt1s.com
- https://y2mate.com
- https://savefrom.net

1. Paste your YouTube URL
2. Download as MP4 (1080p recommended)
3. Save the file

**Step 2: Add to Project**

Place your video here:
```
public/
└── videos/
    └── fitness-video.mp4
```

**Step 3: Update Hero.jsx**

Open `src/components/Hero.jsx` and replace the iframe section (lines 16-35) with:

```jsx
<video
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-full object-cover"
  poster="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop"
>
  <source src="/videos/fitness-video.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
```

**Step 4: Launch**

```bash
npm run dev
```

Your local video will play instantly!

---

## 🎬 Alternative Cinematic Fitness Videos

If you need alternatives, here are some great cinematic fitness videos:

### Free Stock Fitness Videos (Pexels)

1. **Woman Running Outdoors**
   - Search: "woman running fitness cinematic"
   - Pexels: https://www.pexels.com/video/woman-running-4753889/
   - Perfect for luxury fitness brand

2. **Gym Workout Cinematic**
   - Search: "gym workout cinematic slow motion"
   - Pexels: https://www.pexels.com/video/person-working-out-4753893/
   - Professional gym atmosphere

3. **Yoga Outdoors**
   - Search: "yoga outdoors cinematic"
   - Pexels: https://www.pexels.com/video/yoga-meditation-3058775/
   - Peaceful wellness vibe

4. **Running in Nature**
   - Search: "running nature cinematic 4k"
   - Pexels: https://www.pexels.com/video/running-outdoors-4753916/
   - Beautiful landscape shots

### YouTube Cinematic Fitness Videos

Search these on YouTube:

1. **"Cinematic fitness motivation 4k"**
   - Multiple professional fitness videos
   - High quality, cinematic look
   - Free to use with proper attribution

2. **"Sony A7 fitness video"**
   - Search for Sony A7 camera fitness demos
   - Professional cinematography
   - Great for tech-forward brand

3. **"Gym cinematic b-roll"**
   - B-roll footage perfect for backgrounds
   - Professional production quality
   - Various workout scenes

---

## 📝 Complete Example

Here's exactly what to do if you have the video URL:

### If your video URL is:
```
https://www.youtube.com/watch?v=ABC123XYZ
```

### Then edit Hero.jsx line 32 to:
```jsx
src="https://www.youtube.com/embed/ABC123XYZ?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=ABC123XYZ"
```

### Save and run:
```bash
npm run dev
```

---

## ✅ Verification Checklist

After adding your video:

- [ ] Video ID copied correctly (no spaces)
- [ ] Replaced in BOTH places in the URL
- [ ] Saved Hero.jsx file
- [ ] Restarted dev server
- [ ] Video plays automatically
- [ ] Video loops seamlessly
- [ ] Text is readable over video
- [ ] Looks good on mobile

---

## 🎨 Customization Tips

### Make Overlay Darker

If text is hard to read, edit `src/components/Hero.jsx` around line 35:

```jsx
{/* Current overlay */}
<div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white pointer-events-none"></div>

{/* Darker overlay */}
<div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-white pointer-events-none"></div>
```

### Change Video Position

To focus on a specific part of the video:

```jsx
<video
  style={{ objectPosition: 'center top' }}  // Focus on top
  // or
  style={{ objectPosition: 'center center' }}  // Center (default)
  // or
  style={{ objectPosition: 'center bottom' }}  // Focus on bottom
>
```

---

## 🚨 Troubleshooting

### Video Not Showing?

**For YouTube embeds:**
1. Check if YOUR_VIDEO_ID is replaced
2. Verify video allows embedding (check YouTube settings)
3. Try a different video to test
4. Check browser console for errors (F12)

**For local videos:**
1. Verify file is in `public/videos/` folder
2. Check filename matches exactly in code
3. Ensure video is MP4 format
4. Restart dev server

### Video Won't Autoplay?

- YouTube requires video to be muted for autoplay
- Some browsers block autoplay - user must interact first
- Download video locally for guaranteed autoplay

### Video Quality Poor?

- Download higher resolution (1080p or 4K)
- Use direct MP4 instead of YouTube embed
- Check video compression settings

---

## 💡 Pro Tips

✅ **Use short clips** (10-30 seconds) for seamless loops  
✅ **Compress videos** to under 10MB for fast loading  
✅ **Test on mobile** - videos use more data/battery  
✅ **Choose high contrast videos** for white text readability  
✅ **Download videos** for production site (faster, more reliable)  

---

## 📚 Need More Help?

- **Quick reference**: YOUTUBE_QUICKSTART.txt
- **Detailed YouTube guide**: YOUTUBE_VIDEO_SETUP.md
- **Local video guide**: VIDEO_SETUP.md
- **General troubleshooting**: TROUBLESHOOTING.md

---

## 🎯 Quick Actions

**Right now, to add your video:**

1. Find your Sony A7IV fitness video on YouTube
2. Copy the video ID from the URL
3. Open `src/components/Hero.jsx`
4. Find line 32 with `YOUR_VIDEO_ID`
5. Replace with your actual video ID (2 times)
6. Save and run `npm run dev`

**That's it!** Your cinematic fitness video will be live! 🚀✨
