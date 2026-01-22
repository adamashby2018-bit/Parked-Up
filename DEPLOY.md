# 🚀 Quick Deployment Guide

## Deploy Your Perth Parking App in 2 Minutes!

### Step 1: Get Your Files
Download the `perth-parking` folder containing all app files.

### Step 2: Deploy to Netlify (Easiest Method)

1. **Open Netlify Drop**: 
   Visit https://app.netlify.com/drop in your browser

2. **Drag & Drop**: 
   Drag the entire `perth-parking` folder onto the Netlify Drop page

3. **Wait for Upload**: 
   Netlify will automatically upload and deploy your files (takes ~30 seconds)

4. **Get Your Link**: 
   You'll receive a live URL like: `https://amazing-curie-123abc.netlify.app`

5. **Done!** 🎉
   Your app is now live and accessible on any device!

### What You Get:

✅ Live URL you can share with anyone
✅ HTTPS (secure connection) automatically
✅ Works on Android, iOS, and tablets
✅ Can be installed as a home screen app
✅ Free hosting forever (on Netlify free tier)

### Optional: Custom Domain

Want a custom URL like `perthparking.com`?
1. Buy a domain from Namecheap, GoDaddy, etc.
2. In Netlify, go to Domain Settings
3. Add your custom domain
4. Update DNS settings (Netlify provides instructions)

### Testing Your App:

Once deployed, test on:
- 📱 **Mobile**: Open the URL on your phone
- 💻 **Desktop**: Open in Chrome, Firefox, or Safari  
- 🖥️ **Tablet**: Works great on iPad and Android tablets

### Install on Mobile:

**Android (Chrome):**
1. Open your app URL
2. Tap the menu (⋮)
3. Select "Install app" or "Add to Home Screen"

**iOS (Safari):**
1. Open your app URL
2. Tap the Share button
3. Select "Add to Home Screen"

### Next Steps:

1. **Get a Mapbox token** (optional, for interactive maps):
   - Sign up at https://mapbox.com
   - Copy your token
   - Edit `app.js` and replace the placeholder token

2. **Customize parking data**:
   - Edit `app.js` to add more Perth parking locations
   - Update colors and branding in `styles.css`

3. **Share your app**:
   - Send the URL to friends and family
   - Share on social media
   - Submit to local accessibility groups

---

## Troubleshooting

**Problem**: Files won't upload to Netlify
- **Solution**: Make sure all files are in one folder, then drag the folder (not individual files)

**Problem**: App shows "Map not available"
- **Solution**: This is normal without a Mapbox token. The app still works, showing a placeholder. Add your Mapbox token to enable the interactive map.

**Problem**: Location services don't work
- **Solution**: Make sure your browser has permission to access your location. The app must be served over HTTPS (which Netlify provides automatically).

---

Need help? Check the full README.md file for detailed instructions!
