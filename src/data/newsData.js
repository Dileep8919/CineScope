// Mock data for movie news across different industries
export const categories = [
  { id: 'all', name: 'All News', icon: '📰' },
  { id: 'releases', name: 'New Releases', icon: '🎬' },
  { id: 'gossip', name: 'Celebrity Gossip', icon: '💫' },
  { id: 'announcements', name: 'Announcements', icon: '📢' },
  { id: 'behind-scenes', name: 'Behind the Scenes', icon: '🎥' },
  { id: 'trending', name: 'Trending', icon: '🔥' }
];

export const newsArticles = [
  // Telugu Industry
  {
    id: 1,
    industry: 'telugu',
    category: 'releases',
    title: 'Pushpa 2: The Rule Set for Grand December Release',
    excerpt: 'Allu Arjun starrer to hit screens worldwide with massive expectations',
    image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80',
    date: '2024-12-15',
    trending: true,
    author: 'Rajesh Kumar'
  },
  {
    id: 2,
    industry: 'telugu',
    category: 'gossip',
    title: 'Mahesh Babu Takes a Break: Family Vacation Plans Revealed',
    excerpt: 'Superstar to spend quality time with family before next project begins',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
    date: '2024-12-16',
    trending: false,
    author: 'Priya Menon'
  },
  {
    id: 3,
    industry: 'telugu',
    category: 'announcements',
    title: 'NTR and Prashanth Neel Collaboration Officially Announced',
    excerpt: 'Pan-India project to begin filming in early 2025',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    date: '2024-12-17',
    trending: true,
    author: 'Karthik Reddy'
  },
  {
    id: 4,
    industry: 'telugu',
    category: 'behind-scenes',
    title: 'Behind the Visuals: How Devara Created Stunning Sea Sequences',
    excerpt: 'VFX team reveals secrets behind the blockbuster water scenes',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80',
    date: '2024-12-14',
    trending: false,
    author: 'Sanjay Patel'
  },

  // Hindi Industry
  {
    id: 5,
    industry: 'hindi',
    category: 'releases',
    title: 'Shah Rukh Khan\'s Dunki Opens to Phenomenal Response',
    excerpt: 'Rajkumar Hirani directorial wins hearts across the nation',
    image: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800&q=80',
    date: '2024-12-15',
    trending: true,
    author: 'Ananya Sharma'
  },
  {
    id: 6,
    industry: 'hindi',
    category: 'gossip',
    title: 'Ranbir and Alia Spotted at Airport: New Project Together?',
    excerpt: 'Power couple hints at upcoming collaboration',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    date: '2024-12-16',
    trending: true,
    author: 'Vikram Singh'
  },
  {
    id: 7,
    industry: 'hindi',
    category: 'announcements',
    title: 'Salman Khan Announces Cop Universe Expansion',
    excerpt: 'Tiger franchise to connect with other action films',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80',
    date: '2024-12-17',
    trending: false,
    author: 'Meera Joshi'
  },
  {
    id: 8,
    industry: 'hindi',
    category: 'trending',
    title: 'Animal Continues to Break Records: Crosses 900 Crore Worldwide',
    excerpt: 'Ranbir Kapoor starrer becomes year\'s biggest blockbuster',
    image: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&q=80',
    date: '2024-12-13',
    trending: true,
    author: 'Rahul Kapoor'
  },

  // Tamil Industry
  {
    id: 9,
    industry: 'tamil',
    category: 'releases',
    title: 'Thalapathy Vijay\'s Leo Roars at Box Office',
    excerpt: 'Lokesh Kanagaraj directorial sets new records in Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&q=80',
    date: '2024-12-15',
    trending: true,
    author: 'Senthil Kumar'
  },
  {
    id: 10,
    industry: 'tamil',
    category: 'gossip',
    title: 'Suriya and Karthi to Share Screen After a Decade',
    excerpt: 'Brothers reunite for special project, fans excited',
    image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80',
    date: '2024-12-16',
    trending: false,
    author: 'Divya Lakshmi'
  },
  {
    id: 11,
    industry: 'tamil',
    category: 'announcements',
    title: 'Rajinikanth\'s Jailer 2 Gets Green Signal',
    excerpt: 'Nelson Dilipkumar to return as director for sequel',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80',
    date: '2024-12-17',
    trending: true,
    author: 'Aravind Raj'
  },
  {
    id: 12,
    industry: 'tamil',
    category: 'behind-scenes',
    title: 'Inside Ponniyin Selvan: Making of Epic War Sequences',
    excerpt: 'Mani Ratnam shares insights on historical drama production',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    date: '2024-12-14',
    trending: false,
    author: 'Priya Ramesh'
  },

  // Kannada Industry
  {
    id: 13,
    industry: 'kannada',
    category: 'releases',
    title: 'Yash\'s Toxic First Look Creates Frenzy',
    excerpt: 'KGF star\'s new avatar breaks internet with millions of views',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
    date: '2024-12-15',
    trending: true,
    author: 'Shankar Gowda'
  },
  {
    id: 14,
    industry: 'kannada',
    category: 'gossip',
    title: 'Rishab Shetty Spotted at Temple: Prep for Kantara 2?',
    excerpt: 'Actor-director continues research for highly anticipated sequel',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    date: '2024-12-16',
    trending: false,
    author: 'Deepa Rao'
  },
  {
    id: 15,
    industry: 'kannada',
    category: 'announcements',
    title: 'Puneeth Rajkumar Memorial Film Announced',
    excerpt: 'Star-studded tribute project to honor late superstar',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&q=80',
    date: '2024-12-17',
    trending: true,
    author: 'Ramesh Babu'
  },
  {
    id: 16,
    industry: 'kannada',
    category: 'trending',
    title: 'Kantara Wins National Award: Sandalwood Celebrates',
    excerpt: 'Rishab Shetty\'s masterpiece brings prestigious honor to Kannada cinema',
    image: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800&q=80',
    date: '2024-12-13',
    trending: true,
    author: 'Lakshmi Hegde'
  },

  // Malayalam Industry
  {
    id: 17,
    industry: 'malayalam',
    category: 'releases',
    title: 'Mammootty\'s Bramayugam Creates Box Office Magic',
    excerpt: 'Period horror film receives critical acclaim and commercial success',
    image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&q=80',
    date: '2024-12-15',
    trending: true,
    author: 'Vineeth Nair'
  },
  {
    id: 18,
    industry: 'malayalam',
    category: 'gossip',
    title: 'Fahadh Faasil and Rajkummar Rao: Pan-India Project Loading',
    excerpt: 'Two powerhouse performers in talks for unique collaboration',
    image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=800&q=80',
    date: '2024-12-16',
    trending: false,
    author: 'Sreelatha Menon'
  },
  {
    id: 19,
    industry: 'malayalam',
    category: 'announcements',
    title: 'Prithviraj Sukumaran to Direct Second Film',
    excerpt: 'Actor-director announces period drama with stellar cast',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80',
    date: '2024-12-17',
    trending: true,
    author: 'Ajay Krishna'
  },
  {
    id: 20,
    industry: 'malayalam',
    category: 'behind-scenes',
    title: 'Aavesham Success: Jithu Madhavan Shares Filmmaking Journey',
    excerpt: 'Director reveals how viral moments were created organically',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    date: '2024-12-14',
    trending: false,
    author: 'Maya Pillai'
  }
];

// Function to get filtered news based on industry and category
export const getFilteredNews = (industry, category) => {
  let filtered = newsArticles;

  if (industry !== 'all') {
    filtered = filtered.filter(article => article.industry === industry);
  }

  if (category !== 'all') {
    filtered = filtered.filter(article => article.category === category);
  }

  return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Function to get trending news
export const getTrendingNews = (industry = 'all') => {
  let trending = newsArticles.filter(article => article.trending);
  
  if (industry !== 'all') {
    trending = trending.filter(article => article.industry === industry);
  }

  return trending.slice(0, 6);
};

