# Birthday Tribute Website

A beautiful, elegant birthday website featuring an interactive photo slideshow with heartfelt messages, perfect for celebrating someone special.

## Features

- **Interactive Photo Slideshow** - Smooth crossfade transitions between photos
- **Side-by-side Layout** - Photos paired with meaningful paragraphs
- **Background Music Player** - Optional music with elegant glass-morphism controls
- **Elegant Design** - Sophisticated beige and white color palette
- **Keyboard Navigation** - Use arrow keys to navigate slides
- **Fully Responsive** - Beautiful on desktop, tablet, and mobile
- **Smooth Animations** - Polished transitions and fade effects

## Customization Guide

### Adding Your Own Photos

1. Replace the stock images in `client/src/pages/home.tsx`
2. Import your images at the top of the file:
   ```typescript
   import myPhoto1 from "@assets/my-photos/photo1.jpg";
   ```
3. Update the `imageUrl` in each slide object to use your photos

### Customizing the Messages

Edit the `slides` array in `client/src/pages/home.tsx`:
- **title**: Main heading for each slide
- **paragraph**: Your heartfelt message
- **caption**: Optional subtitle that appears over the photo

### Adding Background Music

A silent placeholder audio file is included by default. To add your own music:

1. Replace `public/music/birthday-song.mp3` with your audio file
   - Supported formats: MP3, WAV, OGG
   - Recommended: Instrumental or soft background music
   - Keep the same filename or update the URL in the code
2. (Optional) Update the track title and artist in `client/src/pages/home.tsx`:
   ```typescript
   const musicTracks: MusicTrack[] = [
     {
       id: 1,
       title: "Your Song Title",
       artist: "Artist Name",
       url: "/music/birthday-song.mp3"
     }
   ];
   ```
3. The music player will automatically play your audio with elegant glassmorphism controls

### Changing Colors

The color palette is defined in `client/src/index.css`. The current theme uses:
- Warm beige backgrounds
- Deep brown text
- Elegant taupe accents

Modify the CSS variables in the `:root` section to customize colors.

### Typography

The website uses:
- **Playfair Display** (serif) for headings - elegant and timeless
- **Inter** (sans-serif) for body text - clean and readable

## Running the Project

```bash
npm run dev
```

The site will be available at `http://localhost:5000`

## Design Features

- **Crossfade Transitions**: 700ms smooth photo transitions
- **Synced Animations**: Text fades in 500ms after photos
- **Glass Morphism**: Music player with backdrop blur effect
- **Responsive Grid**: Adapts beautifully to all screen sizes
- **Keyboard Support**: Arrow keys for navigation

## Tips for the Best Experience

1. **Photo Quality**: Use high-resolution images (at least 1920x1440)
2. **Consistent Aspect Ratio**: 4:3 or 3:2 works best
3. **Message Length**: Keep paragraphs concise for best visual balance
4. **Music Selection**: Choose instrumental or soft background music
5. **Testing**: Preview on multiple devices before sharing

---

Made with love for a special birthday celebration
