// Vercel Serverless Function to fetch articles
export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  
  const { industry = 'all', category = 'all' } = req.query;
  
  const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || '9olsbsff';
  const SANITY_DATASET = process.env.VITE_SANITY_DATASET || 'production';
  const SANITY_TOKEN = process.env.SANITY_API_TOKEN;
  
  try {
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
      headers: SANITY_TOKEN ? { 'Authorization': `Bearer ${SANITY_TOKEN}` } : {}
    });
    
    const data = await response.json();
    res.json({ success: true, articles: data.result || [] });
    
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

