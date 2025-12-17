// Script to add placeholder images to articles
import { createClient } from '@sanity/client';

const client = createClient({
  projectId: '9olsbsff',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: 'skHZZS6apvUfbKWlyoo3b7pQZCZCYLR1tHSsoIxSgcs7335wAABT0Y5tGVjQNxO2a9ZZuVGKY43R7leWo03yUMJgKuS1ggOa3XDEtlNMvGY3qVZvnpCU2tOHxJ0TQDdMX14VXGWd5rH5kBZqLWNY9I85Ne3sLv0Dhqf7ARUML2XwNofivGOy',
  useCdn: false,
});

// High-quality movie images from Unsplash
const imageUrls = [
  'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80', // Cinema
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80', // Movie theater
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80', // Film
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80', // Camera
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80', // Film set
  'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800&q=80', // Cinema hall
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80', // Movie
  'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&q=80', // Film reel
];

async function addImages() {
  console.log('🎬 Fetching all articles...');
  
  const articles = await client.fetch('*[_type == "article" && !defined(image)]');
  
  console.log(`Found ${articles.length} articles without images\n`);
  
  for (let i = 0; i < articles.length; i++) {
    const article = articles[i];
    const imageUrl = imageUrls[i % imageUrls.length];
    
    try {
      // Upload image from URL
      const imageAsset = await client.assets.upload('image', fetch(imageUrl).then(res => res.blob()), {
        filename: `article-${article._id}.jpg`
      });
      
      // Update article with image
      await client.patch(article._id).set({
        image: {
          _type: 'image',
          asset: {
            _type: 'reference',
            _ref: imageAsset._id
          }
        }
      }).commit();
      
      console.log(`✅ Added image to: ${article.title}`);
    } catch (error) {
      console.log(`⚠️  Error for ${article.title}:`, error.message);
    }
  }
  
  console.log('\n🎉 Done! Refresh your website to see images!');
}

addImages();

