# 🚀 Automated Deployment Script

Your Perth Parking app now includes an **automated deployment script** that makes deployment even easier!

## Quick Start

### On Mac/Linux:

1. Open Terminal
2. Navigate to the perth-parking folder:
   ```bash
   cd path/to/perth-parking
   ```
3. Run the script:
   ```bash
   ./deploy.sh
   ```

### On Windows:

1. Open Git Bash or WSL
2. Navigate to the perth-parking folder:
   ```bash
   cd path/to/perth-parking
   ```
3. Run the script:
   ```bash
   bash deploy.sh
   ```

## What the Script Does

The deployment script offers **8 deployment options**:

### 1. 🌐 Netlify (Recommended)
- Automatically installs Netlify CLI if needed
- Deploys your app with one command
- Gives you a live URL instantly
- **Best for**: Beginners, fastest deployment

### 2. ⚡ Vercel
- Automatically installs Vercel CLI if needed
- Fast, optimized deployment
- Great developer experience
- **Best for**: Modern web apps

### 3. 📦 GitHub Pages
- Initializes git repository
- Pushes to GitHub
- Provides instructions for GitHub Pages setup
- **Best for**: Open source projects

### 4. 📤 Manual Upload
- Shows you what files to upload
- Provides FTP/SFTP instructions
- **Best for**: Traditional web hosting

### 5. 🐍 Python Local Server
- Starts a local development server
- Test at http://localhost:8000
- **Best for**: Quick local testing

### 6. 📗 Node.js Local Server
- Installs and runs http-server
- Test at http://localhost:8080
- **Best for**: Node.js developers

### 7. 🐳 Docker Container
- Builds a Docker image
- Creates nginx-based container
- **Best for**: Production deployments, scalability

### 8. 🚪 Exit
- Cancels deployment

## Example Usage

```bash
$ ./deploy.sh

╔══════════════════════════════════════════════════════════╗
║  Perth Accessible Parking Navigator - Deployment Tool  ║
║                    Version 1.1.0                         ║
╚══════════════════════════════════════════════════════════╝

✓ Deployment files found

Select deployment platform:

  1) Netlify (Recommended - Easy, Fast, Free)
  2) Vercel (Fast, Free, Great DX)
  3) GitHub Pages (Free, Simple)
  4) Manual Upload (FTP/SFTP)
  5) Test Locally (Python Server)
  6) Test Locally (Node.js Server)
  7) Docker Container
  8) Exit

Enter your choice (1-8): 1

Deploying to Netlify...
✓ Netlify CLI ready
Starting deployment...
[Deployment process runs...]
✓ Deployment complete!
Your app is now live on Netlify
```

## Prerequisites

Depending on your deployment choice, you may need:

- **Netlify/Vercel**: Node.js and npm
- **GitHub Pages**: Git
- **Python Server**: Python 3
- **Node.js Server**: Node.js and npm
- **Docker**: Docker installed

## Troubleshooting

### "Permission denied" error
```bash
chmod +x deploy.sh
./deploy.sh
```

### Script won't run on Windows
Use Git Bash or Windows Subsystem for Linux (WSL):
```bash
bash deploy.sh
```

### "Command not found" errors
The script will try to install missing tools automatically. If it fails:
- **Netlify**: `npm install -g netlify-cli`
- **Vercel**: `npm install -g vercel`
- **http-server**: `npm install -g http-server`

## Alternative: Manual Netlify Drop

If you prefer the simplest method without command line:

1. Visit https://app.netlify.com/drop
2. Drag the perth-parking folder
3. Done!

## Post-Deployment

After deploying, the script shows a checklist:
- □ Test PWA installation on iOS
- □ Test PWA installation on Android
- □ Verify HTTPS is working
- □ Check geolocation permission
- □ Test map loading
- □ Try navigation feature
- □ Test resources button
- □ Verify all external links work
- □ Run Lighthouse audit

## Need Help?

- **Script issues**: Check the README.md
- **Deployment questions**: See DEPLOY.md
- **App customization**: See README.md "Customization" section

---

Happy deploying! 🎉
