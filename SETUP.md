# 🚀 CineScope Setup Guide

## Prerequisites Installation

### 1. Install Node.js

**macOS (using Homebrew):**
```bash
brew install node
```

**Or download directly:**
Visit https://nodejs.org/ and download the LTS version (v20.x recommended)

Verify installation:
```bash
node --version  # Should show v16.x or higher
npm --version   # Should show v8.x or higher
```

## Project Setup

### Step 1: Navigate to Project Directory
```bash
cd /Users/dgurrapu/Movienews
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- React 18.3 - UI framework
- Vite 5.2 - Build tool
- Tailwind CSS 3.4 - Styling
- Lucide React - Icons
- And other necessary dependencies

### Step 3: Start Development Server
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

### Step 4: Build for Production (Optional)
```bash
npm run build
```

Production files will be in the `dist/` folder.

## What You'll See

Once running, you'll experience:

✅ **Stunning Homepage** - Cinematic hero section with golden-dark theme  
✅ **Industry Selector** - Dropdown to switch between Telugu, Hindi, Tamil, Kannada, Malayalam  
✅ **Trending Section** - Top 6 trending news stories with rankings  
✅ **Category Filters** - Filter by Releases, Gossip, Announcements, etc.  
✅ **News Grid** - Beautiful card layout with all the latest news  
✅ **Responsive Design** - Perfect on mobile, tablet, and desktop  
✅ **Smooth Animations** - Professional hover effects and transitions  

## Features Included

### 🎯 Core Functionality
- [x] Multilingual industry selector (5 industries)
- [x] Persistent industry selection (localStorage)
- [x] Dynamic content filtering
- [x] Category-based filtering
- [x] Trending news section
- [x] Responsive navigation with mobile menu
- [x] Beautiful news cards with metadata
- [x] Footer with social links and newsletter

### 🎨 Design Elements
- [x] Cinematic golden-dark color scheme
- [x] Custom animations and transitions
- [x] Gradient overlays and glow effects
- [x] Professional typography (Montserrat font)
- [x] Accessible design (keyboard navigation, screen readers)
- [x] Modern card-based layout

### 📱 Responsiveness
- [x] Mobile-first design approach
- [x] Tablet optimization (768px+)
- [x] Desktop optimization (1024px+)
- [x] Touch-friendly interactions
- [x] Adaptive grid layouts

## Project Structure Explained

```
Movienews/
│
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # Top nav with industry selector
│   │   ├── Hero.jsx         # Hero section with stats
│   │   ├── TrendingSection.jsx  # Trending news
│   │   ├── CategoryFilter.jsx   # Category buttons
│   │   ├── NewsGrid.jsx     # Main news display
│   │   ├── NewsCard.jsx     # Individual article card
│   │   └── Footer.jsx       # Bottom section
│   │
│   ├── context/
│   │   └── LanguageContext.jsx  # Global state management
│   │
│   ├── data/
│   │   └── newsData.js      # 20+ mock news articles
│   │
│   ├── App.jsx              # Main application
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles + animations
│
├── public/                  # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind config
└── README.md               # Documentation
```

## Customization Tips

### Add More News Articles
Edit `src/data/newsData.js` and add to the `newsArticles` array.

### Change Theme Colors
Edit `tailwind.config.js` in the `colors.cinema` section.

### Modify Components
All components are in `src/components/` - they're well-commented and easy to understand.

## Troubleshooting

### Port 3000 Already in Use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change port in vite.config.js
```

### Dependencies Not Installing?
```bash
# Clear cache and retry
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Styles Not Loading?
Make sure Tailwind is properly configured. Try:
```bash
npm run dev
# Hard refresh browser (Cmd+Shift+R on Mac)
```

## Next Steps

1. **Replace Mock Data**: Connect to a real API for live news
2. **Add Authentication**: User accounts and personalization
3. **Implement Search**: Full-text search across articles
4. **Social Sharing**: Share buttons for each article
5. **Comments System**: Let users discuss news
6. **Push Notifications**: Real-time news alerts

## Support

If you encounter any issues:
1. Check that Node.js v16+ is installed
2. Ensure all dependencies installed successfully
3. Clear browser cache and try again
4. Check browser console for errors

---

**Enjoy building the ultimate movie news platform!** 🎬✨

