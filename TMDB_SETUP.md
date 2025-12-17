# 🎬 TMDB API Setup Guide

## What is TMDB?

The Movie Database (TMDB) is the world's most popular and authoritative source for movie, TV, and celebrity content. We'll use it to get official movie posters, ratings, cast info, and more.

---

## Step-by-Step Setup

### 1. Create TMDB Account

1. Visit: https://www.themoviedb.org/
2. Click **"Join TMDB"** (top-right)
3. Sign up (free, no credit card needed)
4. Verify your email

### 2. Request API Key

1. Log in to TMDB
2. Go to **Settings** → **API**
3. Click **"Request an API Key"**
4. Choose **"Developer"** option
5. Fill out the form:
   - **Application Name:** CineScope
   - **Application URL:** http://localhost:3000 (or your domain)
   - **Application Summary:** Movie news platform for Indian cinema
6. Accept Terms of Use
7. Submit

### 3. Get Your API Key

Once approved (usually instant):
- You'll see your **API Key (v3 auth)**
- Copy this key

### 4. Configure in CineScope

Add to `.env.local`:

```bash
# TMDB API Configuration
VITE_TMDB_API_KEY=your_api_key_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

Example:
```bash
VITE_TMDB_API_KEY=abc123def456ghi789jkl012mno345pq
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

---

## 🧪 Test Your Integration

### Option 1: Test in Browser Console

```javascript
// Open http://localhost:3000
// Press F12 → Console
const apiKey = 'your_api_key';
fetch(`https://api.themoviedb.org/3/movie/550?api_key=${apiKey}`)
  .then(res => res.json())
  .then(data => console.log(data));
```

### Option 2: Test with Node.js

Create `test-tmdb.js`:
```javascript
const TMDB_API_KEY = 'your_key';
const TMDB_URL = 'https://api.themoviedb.org/3';

// Test: Get movie details
fetch(`${TMDB_URL}/movie/550?api_key=${TMDB_API_KEY}`)
  .then(res => res.json())
  .then(data => {
    console.log('✅ TMDB Working!');
    console.log('Movie:', data.title);
    console.log('Rating:', data.vote_average);
  })
  .catch(err => console.error('❌ Error:', err));
```

Run: `node test-tmdb.js`

---

## 🎯 How It's Used in CineScope

### 1. Movie Posters
When creating articles in Sanity, you can add TMDB movie ID:
```javascript
movieData: {
  tmdbId: 12345 // TMDB movie ID
}
```

The app automatically fetches and displays the official poster!

### 2. Movie Information
Articles show:
- Official movie poster
- Rating (out of 10)
- Release date
- Cast information
- Movie overview

### 3. Image URLs
TMDB provides multiple image sizes:
- **Poster sizes:** w185, w342, w500, w780, original
- **Backdrop sizes:** w300, w780, w1280, original

Our app automatically selects the best size for each device.

---

## 📖 Finding TMDB Movie IDs

### Method 1: TMDB Website
1. Go to https://www.themoviedb.org/
2. Search for a movie (e.g., "Pushpa 2")
3. Look at URL: `https://www.themoviedb.org/movie/1003581-pushpa-the-rule`
4. Movie ID is `1003581`

### Method 2: TMDB Search API
```bash
curl "https://api.themoviedb.org/3/search/movie?api_key=YOUR_KEY&query=pushpa"
```

### Method 3: In Sanity Studio
When creating articles, search for movies directly in the interface (if you build a custom input component).

---

## 🔥 Popular Indian Movies on TMDB

Use these IDs for testing:

| Movie | Language | TMDB ID |
|-------|----------|---------|
| Pushpa 2: The Rule | Telugu | 1003581 |
| KGF Chapter 2 | Kannada | 951491 |
| RRR | Telugu | 924482 |
| Jawan | Hindi | 1010581 |
| Leo | Tamil | 1041613 |
| Pathaan | Hindi | 842675 |
| Kantara | Kannada | 1053107 |
| Brahmastra | Hindi | 558449 |
| Vikram | Tamil | 860425 |
| 2018 | Malayalam | 507569 |

---

## ⚠️ Important Notes

### Rate Limits (Free Tier)
- **40 requests per 10 seconds**
- **10,000+ requests per day**
- More than enough for CineScope!

### Best Practices
1. ✅ Cache movie data to reduce API calls
2. ✅ Only fetch movie info when needed
3. ✅ Don't expose API key in client code (use .env)
4. ✅ Handle errors gracefully

### Security
- ✅ API key is in `.env.local` (not committed to Git)
- ✅ All requests go through your app (not exposed)
- ✅ TMDB API is read-only (safe to use)

---

## 🎨 Example: Adding Movie to Article

### In Sanity Studio:

1. Create new Article
2. Fill basic info (title, excerpt, etc.)
3. In **Movie Data** section:
   - **TMDB ID:** 1003581
   - **Movie Title:** Pushpa 2: The Rule
   - **Release Date:** 2024-12-06

4. Publish article

### Result on Website:
- ✅ Article shows official Pushpa 2 poster
- ✅ Movie rating displayed
- ✅ High-quality image from TMDB CDN
- ✅ Automatic updates if TMDB data changes

---

## 🔧 Troubleshooting

### Issue: "TMDB API key not configured"
**Solution:** Check `.env.local` has `VITE_TMDB_API_KEY`

### Issue: "Invalid API key"
**Solution:** 
1. Verify key is correct (copy-paste from TMDB)
2. Make sure there are no spaces
3. Restart dev server after adding key

### Issue: "Movie images not showing"
**Solution:**
1. Verify TMDB ID is correct
2. Check movie exists on TMDB
3. Check browser console for errors

### Issue: "401 Unauthorized"
**Solution:** Your API key might be revoked - generate a new one

---

## 📚 TMDB API Documentation

Full docs: https://developers.themoviedb.org/3

### Useful Endpoints:
- Get movie details: `/movie/{movie_id}`
- Search movies: `/search/movie?query={query}`
- Trending: `/trending/movie/week`
- Now playing: `/movie/now_playing`
- Movie images: `/movie/{movie_id}/images`
- Movie cast: `/movie/{movie_id}/credits`

---

## ✅ Verification Checklist

Before going live:
- [ ] TMDB API key added to `.env.local`
- [ ] Test movie poster loading on localhost
- [ ] Verify images load quickly
- [ ] Check mobile image sizes look good
- [ ] Confirm no API errors in console
- [ ] Test with multiple movies
- [ ] Add TMDB IDs to at least 10 articles

---

## 🚀 Production Deployment

When deploying to Vercel:
1. Add `VITE_TMDB_API_KEY` to Vercel environment variables
2. Don't commit `.env.local` to Git
3. TMDB API works perfectly with serverless functions

---

## 🎉 You're All Set!

With TMDB integrated:
- ✅ Professional movie posters
- ✅ Official movie data
- ✅ Automatic image CDN
- ✅ Always up-to-date info
- ✅ Free forever!

**Next:** Deploy to production (see DEPLOYMENT.md)

