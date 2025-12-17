// Vercel Serverless Function to fetch trending articles
export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  
  const { industry = 'all' } = req.query;
  
  const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || '9olsbsff';
  const SANITY_DATASET = process.env.VITE_SANITY_DATASET || 'production';
  const SANITY_TOKEN = process.env.SANITY_API_TOKEN;
  
  try {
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
      headers: SANITY_TOKEN ? { 'Authorization': `Bearer ${SANITY_TOKEN}` } : {}
    });
    
    const data = await response.json();
    res.json({ success: true, articles: data.result || [] });
    
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

