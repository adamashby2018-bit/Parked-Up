# Perth Accessible Parking App

A Progressive Web App (PWA) for finding accessible parking spaces in Perth, Western Australia. Works on Android, iOS, and tablets.

## Features

- 🗺️ Interactive map showing accessible parking locations
- 🔍 Search by location name or address
- 📍 Get directions to parking spots
- 🎯 Filter by parking type (ACROD, Reserved, Wide Bays)
- ♿ Filter by accessibility features (wheelchair access, elevators, toilets)
- 💰 Filter by cost (free vs paid parking)
- 📱 Works offline as a Progressive Web App
- 🔔 Install on home screen (Android, iOS, tablets)
- 📍 Use your current location to find nearby parking

## Deployment Instructions

### Option 1: Netlify Drop (Easiest - No Account Needed)

1. **Download/Prepare Files**: Make sure you have all these files in a folder:
   - index.html
   - styles.css
   - app.js
   - manifest.json
   - sw.js
   - icon-192.png
   - icon-512.png

2. **Visit Netlify Drop**: Go to https://app.netlify.com/drop

3. **Drag & Drop**: Drag your folder onto the page

4. **Wait**: Netlify will upload and deploy your app

5. **Done!** You'll get a live URL like `https://random-name-123.netlify.app`

### Option 2: Netlify with Account (More Control)

1. Sign up at https://netlify.com
2. Click "Add new site" → "Deploy manually"
3. Drag your folder to deploy
4. Optional: Set up a custom domain
5. Your app is live!

### Option 3: GitHub Pages

1. Create a GitHub repository
2. Upload all files to the repository
3. Go to Settings → Pages
4. Select the branch to deploy from
5. Your app will be live at `https://yourusername.github.io/repo-name`

### Option 4: Vercel

1. Sign up at https://vercel.com
2. Click "New Project"
3. Import your GitHub repository or upload files
4. Deploy!

## Important Notes

### Map Integration

The app currently uses a fallback map display. To enable the interactive Mapbox map:

1. Sign up for a free Mapbox account at https://mapbox.com
2. Get your API token
3. Replace the token in `app.js` line 232:
   ```javascript
   mapboxgl.accessToken = 'YOUR_ACTUAL_MAPBOX_TOKEN_HERE';
   ```

### Customization

- **Parking Locations**: Edit the `parkingLocations` array in `app.js` to add/remove locations
- **Colors**: Modify CSS variables in `styles.css` (lines 1-11)
- **Features**: Customize filters and facilities in `index.html` and `app.js`

## File Structure

```
perth-parking/
├── index.html          # Main HTML file
├── styles.css          # Styles and layout
├── app.js             # Application logic
├── manifest.json      # PWA manifest
├── sw.js              # Service worker (offline support)
├── icon-192.png       # App icon 192x192
├── icon-512.png       # App icon 512x512
└── README.md          # This file
```

## Browser Support

- ✅ Chrome (Android, Desktop)
- ✅ Safari (iOS, macOS)
- ✅ Firefox
- ✅ Edge
- ✅ Samsung Internet
- ✅ Opera

## Features Explained

### Progressive Web App (PWA)
- Install on home screen like a native app
- Works offline after first load
- Fast loading with caching

### Accessibility
- High contrast colors
- Large touch targets (44px minimum)
- Screen reader compatible
- Keyboard navigation support

### Mobile Optimized
- Responsive design
- Touch-friendly interface
- Optimized for small screens
- Works in portrait and landscape

## Testing Locally

To test the app locally before deployment:

1. Install a local server (e.g., `python -m http.server` or Live Server extension in VS Code)
2. Open the app in your browser
3. Test on mobile using Chrome DevTools device emulation

## Data Source

The parking location data is currently mock data for demonstration. In production, you would:

1. Connect to Perth City Council API (if available)
2. Use a database to store parking locations
3. Implement real-time availability updates
4. Add user-submitted locations

## License

This app is provided as-is for demonstration purposes. Parking location data should be verified with official sources.

## Support

For issues or questions about deployment, check the hosting platform's documentation:
- Netlify: https://docs.netlify.com
- Vercel: https://vercel.com/docs
- GitHub Pages: https://docs.github.com/pages

---

Made for accessibility in Perth, WA 🦘
