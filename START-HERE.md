# 🎯 Getting Started - Perth Accessible Parking App

Welcome! Here's how to get your app live in under 5 minutes.

## 📋 What You Have

Your `perth-parking` folder contains:
- ✅ Complete working app
- ✅ 10 Perth parking locations
- ✅ PWA support (installable on phones)
- ✅ Offline capability
- ✅ Interactive features
- ✅ Automated deployment script

## 🚀 Three Ways to Deploy

### Option 1: Drag & Drop (Easiest - 2 minutes)

1. Go to https://app.netlify.com/drop
2. Drag the `perth-parking` folder onto the page
3. Wait 30 seconds
4. Get your live URL!

**No account needed. No command line. Just works!**

---

### Option 2: Automated Script (Recommended - 3 minutes)

**On Mac/Linux:**
```bash
cd perth-parking
./deploy.sh
```

**On Windows (Git Bash):**
```bash
cd perth-parking
bash deploy.sh
```

Then choose option 1 (Netlify) or 2 (Vercel).

See `DEPLOYMENT-SCRIPT-GUIDE.md` for full details.

---

### Option 3: Manual Deployment (5 minutes)

See the full guide in `DEPLOY.md`.

---

## ✨ After Deployment

### Test Your App:

1. **On Mobile**: 
   - Open the URL on your phone
   - Tap menu → "Add to Home Screen"
   - App installs like a native app!

2. **On Desktop**:
   - Open the URL in Chrome/Edge/Safari
   - Look for install icon in address bar
   - Click to install

### What Works:

- ✅ Search parking by name/address
- ✅ Filter by type (ACROD, Reserved, Wide)
- ✅ Filter by facilities (wheelchair, elevator, toilet)
- ✅ Filter by cost (free/paid)
- ✅ Get directions to any spot
- ✅ Use your current location
- ✅ Works offline after first visit

## 🎨 Customize Your App

### Add More Parking Locations:

Edit `app.js` (line 6) - add locations to the array:

```javascript
{
    id: 11,
    name: "Your Location Name",
    address: "123 Example St, Perth",
    lat: -31.9505,
    lng: 115.8605,
    type: "acrod",  // or "reserved" or "wide"
    spaces: 5,
    free: false,
    facilities: {
        wheelchair: true,
        elevator: false,
        toilet: true
    },
    hours: "24/7",
    cost: "$3.00/hour"
}
```

### Change Colors:

Edit `styles.css` (lines 1-11) - modify the CSS variables:

```css
:root {
    --primary: #0066CC;        /* Main blue color */
    --secondary: #FF6B35;      /* Orange accent */
    --success: #00C48C;        /* Green for free parking */
    /* ... etc ... */
}
```

### Enable Interactive Map:

1. Sign up at https://mapbox.com (free account)
2. Get your API token
3. Edit `app.js` (line 232)
4. Replace the token:
   ```javascript
   mapboxgl.accessToken = 'YOUR_TOKEN_HERE';
   ```

## 📖 Documentation Files

- **README.md** - Full documentation
- **DEPLOY.md** - Quick deployment guide
- **DEPLOYMENT-SCRIPT-GUIDE.md** - Automated script details
- **This file** - Getting started

## 🆘 Need Help?

### Common Issues:

**"Map not showing"**
- Normal without Mapbox token
- App still works with list view
- Add token to enable interactive map

**"Location button not working"**
- Allow location permission in browser
- Must use HTTPS (Netlify/Vercel provide this)

**"Can't install app"**
- Must visit via HTTPS
- Try Chrome/Safari
- Some browsers may not support PWA

### Still Stuck?

1. Check README.md for detailed docs
2. Review DEPLOY.md for deployment help
3. Try the automated script (option 2 above)

## 🎉 You're Ready!

Pick a deployment method above and get your app live in minutes.

**Recommended Path:**
1. Deploy with Netlify Drop (easiest)
2. Test on your phone
3. Customize the parking locations
4. Add Mapbox token (optional)
5. Redeploy with updates

---

Made with ♿ for accessibility in Perth, WA
