// Simple proxy server to fetch from Sanity and avoid CORS
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const SANITY_PROJECT_ID = '9olsbsff';
const SANITY_DATASET = 'production';
const SANITY_TOKEN = 'skHZZS6apvUfbKWlyoo3b7pQZCZCYLR1tHSsoIxSgcs7335wAABT0Y5tGVjQNxO2a9ZZuVGKY43R7leWo03yUMJgKuS1ggOa3XDEtlNMvGY3qVZvnpCU2tOHxJ0TQDdMX14VXGWd5rH5kBZqLWNY9I85Ne3sLv0Dhqf7ARUML2XwNofivGOy';

app.get('/api/articles', async (req, res) => {
  try {
    const { industry = 'all', category = 'all' } = req.query;
    
    let filter = '_type == "article" && !(_id in path("drafts.**"))';
    if (industry !== 'all') {
      filter += ` && industry == "${industry}"`;
    }
    if (category !== 'all') {
      filter += ` && category == "${category}"`;
    }
    
    const query = `*[${filter}] | order(publishedAt desc) {
      _id, title, slug, excerpt, publishedAt, industry, category, trending, views,
      "imageUrl": image.asset->url,
      "author": author->{name}
    }`;
    
    const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${SANITY_TOKEN}`
      }
    });
    
    const data = await response.json();
    res.json({ success: true, articles: data.result || [] });
    
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/trending', async (req, res) => {
  try {
    const { industry = 'all' } = req.query;
    
    let filter = '_type == "article" && trending == true && !(_id in path("drafts.**"))';
    if (industry !== 'all') {
      filter += ` && industry == "${industry}"`;
    }
    
    const query = `*[${filter}] | order(views desc, publishedAt desc)[0...6] {
      _id, title, slug, excerpt, industry, category, views,
      "imageUrl": image.asset->url
    }`;
    
    const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${SANITY_TOKEN}`
      }
    });
    
    const data = await response.json();
    res.json({ success: true, articles: data.result || [] });
    
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Proxy server running on http://localhost:${PORT}`);
  console.log(`📡 Articles: http://localhost:${PORT}/api/articles`);
  console.log(`🔥 Trending: http://localhost:${PORT}/api/trending`);
});

