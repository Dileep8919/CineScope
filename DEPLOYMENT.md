# 🚀 Deployment Guide - CineScope to Production

## Overview

This guide covers deploying your CineScope platform from localhost to a public production URL accessible worldwide.

---

## 🎯 Deployment Platform: Vercel (Recommended)

### Why Vercel?
- ✅ **Zero Configuration** - Works instantly with Vite
- ✅ **Free Tier** - 100GB bandwidth, unlimited requests
- ✅ **Global CDN** - Fast loading worldwide
- ✅ **Automatic HTTPS** - SSL certificates included
- ✅ **Git Integration** - Auto-deploy on push
- ✅ **Preview URLs** - Test before going live

---

## 📋 Pre-Deployment Checklist

### 1. ✅ Prerequisites Complete
- [ ] Sanity CMS configured with content
- [ ] TMDB API key added
- [ ] All environment variables set
- [ ] App works on localhost
- [ ] No console errors
- [ ] All features tested

### 2. ✅ Code Ready
- [ ] Hardcoded data removed
- [ ] API calls working
- [ ] Loading states implemented
- [ ] Error handling added
- [ ] Images optimized
- [ ] Build succeeds locally

### 3. ✅ Content Ready
- [ ] At least 20 articles published
- [ ] Multiple industries covered
- [ ] Good quality images
- [ ] Trending articles marked
- [ ] Authors created

---

## 🚀 Deployment Steps

### Step 1: Prepare Git Repository

```bash
cd /Users/dgurrapu/Movienews

# Initialize git (if not already)
git init

# Create .gitignore (should already exist)
# Make sure it includes:
# node_modules/
# dist/
# .env.local
# .DS_Store

# Add all files
git add .

# Commit
git commit -m "Ready for production deployment"
```

### Step 2: Push to GitHub

```bash
# Create new repository on GitHub.com
# Name it: cinescope-movie-news

# Add remote
git remote add origin https://github.com/yourusername/cinescope-movie-news.git

# Push
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

#### Option A: Vercel Dashboard (Easiest)

1. **Visit:** https://vercel.com/
2. **Sign up/Login** (use GitHub account)
3. **Import Project:**
   - Click "Add New" → "Project"
   - Select your GitHub repository
   - Click "Import"

4. **Configure Project:**
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** ./
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

5. **Add Environment Variables:**
   Click "Environment Variables" and add:

   ```
   VITE_SANITY_PROJECT_ID = your_sanity_project_id
   VITE_SANITY_DATASET = production
   VITE_SANITY_API_VERSION = 2024-01-01
   VITE_TMDB_API_KEY = your_tmdb_key
   VITE_TMDB_BASE_URL = https://api.themoviedb.org/3
   VITE_TMDB_IMAGE_BASE_URL = https://image.tmdb.org/t/p
   VITE_API_BASE_URL = https://your-app.vercel.app/api
   VITE_APP_URL = https://your-app.vercel.app
   NODE_ENV = production
   ```

6. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site is live! 🎉

#### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd /Users/dgurrapu/Movienews
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? cinescope
# - Which directory? ./
# - Want to override settings? No

# Production deployment
vercel --prod
```

### Step 4: Configure Custom Domain (Optional)

1. In Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain: `cinescope.com`
3. Follow DNS configuration instructions
4. Wait for DNS propagation (5-30 minutes)

---

## 🔐 Security Configuration

### 1. Environment Variables Best Practices

**Never commit to Git:**
- ❌ `.env.local`
- ❌ API keys
- ❌ Tokens

**Add to `.gitignore`:**
```
.env.local
.env.production
.env*.local
```

### 2. Vercel Environment Variables

Set these in Vercel Dashboard:
- **Production:** Used for main site
- **Preview:** Used for pull request previews
- **Development:** Used for `vercel dev`

### 3. CORS Configuration

If you add a backend API, configure CORS:
```javascript
// Allow only your domain
const allowedOrigins = [
  'https://cinescope.vercel.app',
  'https://www.yourdomain.com'
];
```

---

## 🎨 Post-Deployment Setup

### 1. Update Sanity CORS

1. Go to Sanity Dashboard
2. Settings → API → CORS Origins
3. Add: `https://your-app.vercel.app`
4. Save

### 2. Test Production Site

Visit your live URL and check:
- [ ] Homepage loads
- [ ] Articles display
- [ ] Images load
- [ ] Industry selector works
- [ ] Category filters work
- [ ] Trending section shows
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Fast loading (< 3 seconds)

### 3. Set up Analytics (Optional)

**Google Analytics:**
```javascript
// Add to index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
```

**Vercel Analytics:**
- Enable in Vercel Dashboard → Analytics
- Free tier included

---

## 📊 Performance Optimization

### 1. Enable Vercel Speed Insights

```bash
npm install @vercel/speed-insights

// Add to App.jsx
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <>
      <YourApp />
      <SpeedInsights />
    </>
  );
}
```

### 2. Image Optimization

Vercel automatically optimizes images, but you can enhance:
- Use Sanity CDN for images
- Lazy load images (already implemented)
- Use appropriate image sizes

### 3. Caching Strategy

Configure in `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## 🔄 Continuous Deployment

### Automatic Deployments

Every time you push to GitHub:
1. Vercel automatically builds
2. Runs tests (if configured)
3. Deploys to preview URL
4. Merge to `main` → production deployment

### Manual Deployment

```bash
# Deploy to production
vercel --prod

# Deploy to preview
vercel
```

---

## 🌍 DNS & Domain Setup

### Option 1: Vercel Domain (Free)
- Your site: `https://cinescope.vercel.app`
- No configuration needed
- Ready immediately

### Option 2: Custom Domain

#### Buy Domain:
- Namecheap: ~$12/year
- GoDaddy: ~$15/year
- Google Domains: ~$12/year

#### Configure DNS:
1. Add domain in Vercel
2. Update DNS records:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com

   Type: A
   Name: @
   Value: 76.76.21.21
   ```
3. Wait for propagation

---

## 📈 Monitoring & Maintenance

### 1. Uptime Monitoring

**Free Services:**
- UptimeRobot: https://uptimerobot.com/
- Pingdom: Free tier available

**Setup:**
- Monitor: `https://your-site.vercel.app`
- Check interval: 5 minutes
- Alert: Email/SMS on downtime

### 2. Error Tracking

**Sentry (Recommended):**
```bash
npm install @sentry/react

// Add to main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production"
});
```

### 3. Analytics

Track:
- Page views
- User engagement
- Popular articles
- Industry preferences
- Device breakdown

---

## 🐛 Troubleshooting

### Issue: Build Fails
```bash
# Test build locally
npm run build

# Check for errors
# Fix, commit, push
```

### Issue: Environment Variables Not Working
- Verify names start with `VITE_` for client-side
- Redeploy after adding variables
- Check Vercel Dashboard → Environment Variables

### Issue: 404 Errors
- Check `vercel.json` rewrites
- Ensure all routes handled
- Test locally with `npm run preview`

### Issue: Images Not Loading
- Verify Sanity CORS settings
- Check image URLs in console
- Test image CDN directly

### Issue: Slow Loading
- Enable Vercel Analytics
- Check Lighthouse score
- Optimize images
- Enable caching

---

## ✅ Deployment Checklist

### Before Going Live:
- [ ] All features working on localhost
- [ ] Sanity CMS populated with content
- [ ] TMDB integration working
- [ ] Environment variables configured
- [ ] Build succeeds locally
- [ ] No console errors
- [ ] Mobile responsive tested
- [ ] All links work
- [ ] SEO meta tags added
- [ ] Analytics setup (optional)

### After Deployment:
- [ ] Production site loads
- [ ] All features work live
- [ ] Images load correctly
- [ ] API calls successful
- [ ] Lighthouse score > 90
- [ ] Mobile testing complete
- [ ] Cross-browser testing done
- [ ] HTTPS working
- [ ] Custom domain configured (if using)
- [ ] Uptime monitoring setup

---

## 🎉 Congratulations!

Your CineScope platform is now **LIVE** and accessible worldwide!

### Your Live URLs:
- **Production:** `https://cinescope.vercel.app`
- **Sanity Studio:** `https://your-studio.sanity.studio`

### Next Steps:
1. Share your site!
2. Monitor performance
3. Add more content daily
4. Gather user feedback
5. Iterate and improve

### Scaling:
As traffic grows:
- Vercel automatically scales
- Sanity handles increased requests
- No infrastructure management needed

---

## 📞 Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Sanity Docs:** https://www.sanity.io/docs
- **TMDB Docs:** https://developers.themoviedb.org/

---

**Your movie news platform is now production-ready and live!** 🚀🎬✨

