#!/bin/bash

################################################################################
# Perth Accessible Parking Navigator - Automated Deployment Script
# Version 1.1.0
################################################################################

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Banner
echo -e "${BLUE}"
echo "╔══════════════════════════════════════════════════════════╗"
echo "║  Perth Accessible Parking Navigator - Deployment Tool  ║"
echo "║                    Version 1.1.0                         ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Check if we're in the deployment directory
if [ ! -f "index.html" ]; then
    echo -e "${RED}Error: index.html not found. Please run this script from the deployment directory.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Deployment files found${NC}"
echo ""

# Display deployment options
echo -e "${YELLOW}Select deployment platform:${NC}"
echo ""
echo "  1) Netlify (Recommended - Easy, Fast, Free)"
echo "  2) Vercel (Fast, Free, Great DX)"
echo "  3) GitHub Pages (Free, Simple)"
echo "  4) Manual Upload (FTP/SFTP)"
echo "  5) Test Locally (Python Server)"
echo "  6) Test Locally (Node.js Server)"
echo "  7) Docker Container"
echo "  8) Exit"
echo ""

read -p "Enter your choice (1-8): " choice

case $choice in
    1)
        echo ""
        echo -e "${BLUE}Deploying to Netlify...${NC}"
        echo ""
        
        # Check if Netlify CLI is installed
        if ! command -v netlify &> /dev/null; then
            echo -e "${YELLOW}Netlify CLI not found. Installing...${NC}"
            npm install -g netlify-cli
        fi
        
        echo -e "${GREEN}✓ Netlify CLI ready${NC}"
        echo ""
        echo -e "${YELLOW}Starting deployment...${NC}"
        netlify deploy --prod
        
        echo ""
        echo -e "${GREEN}✓ Deployment complete!${NC}"
        echo -e "${BLUE}Your app is now live on Netlify${NC}"
        ;;
        
    2)
        echo ""
        echo -e "${BLUE}Deploying to Vercel...${NC}"
        echo ""
        
        # Check if Vercel CLI is installed
        if ! command -v vercel &> /dev/null; then
            echo -e "${YELLOW}Vercel CLI not found. Installing...${NC}"
            npm install -g vercel
        fi
        
        echo -e "${GREEN}✓ Vercel CLI ready${NC}"
        echo ""
        echo -e "${YELLOW}Starting deployment...${NC}"
        vercel --prod
        
        echo ""
        echo -e "${GREEN}✓ Deployment complete!${NC}"
        echo -e "${BLUE}Your app is now live on Vercel${NC}"
        ;;
        
    3)
        echo ""
        echo -e "${BLUE}Deploying to GitHub Pages...${NC}"
        echo ""
        
        # Check if git is initialized
        if [ ! -d ".git" ]; then
            echo -e "${YELLOW}Initializing git repository...${NC}"
            git init
            echo -e "${GREEN}✓ Git initialized${NC}"
        fi
        
        # Check if remote exists
        if ! git remote | grep -q "origin"; then
            echo ""
            read -p "Enter your GitHub repository URL: " repo_url
            git remote add origin "$repo_url"
            echo -e "${GREEN}✓ Remote added${NC}"
        fi
        
        echo ""
        echo -e "${YELLOW}Creating deployment...${NC}"
        git add .
        git commit -m "Deploy Perth Accessible Parking v1.1.0"
        git branch -M main
        git push -u origin main
        
        echo ""
        echo -e "${GREEN}✓ Pushed to GitHub${NC}"
        echo -e "${YELLOW}Next steps:${NC}"
        echo "1. Go to your repository on GitHub"
        echo "2. Click Settings > Pages"
        echo "3. Set Source to 'main' branch"
        echo "4. Click Save"
        echo ""
        echo -e "${BLUE}Your app will be available at: https://yourusername.github.io/your-repo${NC}"
        ;;
        
    4)
        echo ""
        echo -e "${BLUE}Manual Upload Instructions${NC}"
        echo ""
        echo -e "${YELLOW}Files to upload:${NC}"
        echo "  • index.html"
        echo "  • styles.css"
        echo "  • manifest.json"
        echo "  • sw.js"
        echo "  • robots.txt"
        echo "  • sitemap.xml"
        echo ""
        echo -e "${YELLOW}Steps:${NC}"
        echo "1. Connect to your server via FTP/SFTP"
        echo "2. Navigate to your web root (usually public_html or www)"
        echo "3. Upload all files from the deployment folder"
        echo "4. Ensure HTTPS is enabled on your server"
        echo "5. Test at your domain"
        echo ""
        echo -e "${RED}IMPORTANT:${NC} HTTPS is required for PWA features!"
        ;;
        
    5)
        echo ""
        echo -e "${BLUE}Starting local Python server...${NC}"
        echo ""
        
        # Check Python version
        if command -v python3 &> /dev/null; then
            PYTHON_CMD="python3"
        elif command -v python &> /dev/null; then
            PYTHON_CMD="python"
        else
            echo -e "${RED}Error: Python not found. Please install Python.${NC}"
            exit 1
        fi
        
        PORT=8000
        echo -e "${GREEN}✓ Starting server on port $PORT${NC}"
        echo ""
        echo -e "${YELLOW}Open your browser and navigate to:${NC}"
        echo -e "${BLUE}http://localhost:$PORT${NC}"
        echo ""
        echo -e "${YELLOW}Press Ctrl+C to stop the server${NC}"
        echo ""
        
        $PYTHON_CMD -m http.server $PORT
        ;;
        
    6)
        echo ""
        echo -e "${BLUE}Starting local Node.js server...${NC}"
        echo ""
        
        # Check if http-server is installed
        if ! command -v http-server &> /dev/null; then
            echo -e "${YELLOW}Installing http-server...${NC}"
            npm install -g http-server
        fi
        
        PORT=8080
        echo -e "${GREEN}✓ Starting server on port $PORT${NC}"
        echo ""
        echo -e "${YELLOW}Open your browser and navigate to:${NC}"
        echo -e "${BLUE}http://localhost:$PORT${NC}"
        echo ""
        echo -e "${YELLOW}Press Ctrl+C to stop the server${NC}"
        echo ""
        
        http-server -p $PORT -c-1
        ;;
        
    7)
        echo ""
        echo -e "${BLUE}Building Docker container...${NC}"
        echo ""
        
        # Check if Docker is installed
        if ! command -v docker &> /dev/null; then
            echo -e "${RED}Error: Docker not found. Please install Docker.${NC}"
            exit 1
        fi
        
        # Create Dockerfile
        cat > Dockerfile << 'EOF'
FROM nginx:alpine

# Copy deployment files
COPY . /usr/share/nginx/html/

# Copy nginx config
RUN echo 'server {' > /etc/nginx/conf.d/default.conf && \
    echo '    listen 80;' >> /etc/nginx/conf.d/default.conf && \
    echo '    server_name localhost;' >> /etc/nginx/conf.d/default.conf && \
    echo '    root /usr/share/nginx/html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    index index.html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    location / {' >> /etc/nginx/conf.d/default.conf && \
    echo '        try_files $uri $uri/ /index.html;' >> /etc/nginx/conf.d/default.conf && \
    echo '    }' >> /etc/nginx/conf.d/default.conf && \
    echo '    location = /sw.js {' >> /etc/nginx/conf.d/default.conf && \
    echo '        add_header Cache-Control "no-cache";' >> /etc/nginx/conf.d/default.conf && \
    echo '    }' >> /etc/nginx/conf.d/default.conf && \
    echo '}' >> /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
EOF
        
        echo -e "${YELLOW}Building Docker image...${NC}"
        docker build -t perth-parking:latest .
        
        echo ""
        echo -e "${GREEN}✓ Docker image built successfully${NC}"
        echo ""
        echo -e "${YELLOW}To run the container:${NC}"
        echo -e "${BLUE}docker run -d -p 8080:80 --name perth-parking perth-parking:latest${NC}"
        echo ""
        echo -e "${YELLOW}Then open:${NC}"
        echo -e "${BLUE}http://localhost:8080${NC}"
        ;;
        
    8)
        echo ""
        echo -e "${YELLOW}Deployment cancelled.${NC}"
        exit 0
        ;;
        
    *)
        echo ""
        echo -e "${RED}Invalid choice. Please run the script again.${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}                  Deployment Complete! 🚀                ${NC}"
echo -e "${GREEN}════════════════════════════════════════════════════════${NC}"
echo ""
echo -e "${YELLOW}Post-deployment checklist:${NC}"
echo "  □ Test PWA installation on iOS"
echo "  □ Test PWA installation on Android"
echo "  □ Verify HTTPS is working"
echo "  □ Check geolocation permission"
echo "  □ Test map loading"
echo "  □ Try navigation feature"
echo "  □ Test resources button"
echo "  □ Verify all external links work"
echo "  □ Run Lighthouse audit"
echo "  □ Set up analytics (if not done)"
echo ""
echo -e "${BLUE}Need help? See README.md for detailed documentation${NC}"
echo ""
