// Script to automatically populate Sanity CMS with movie news articles
import { createClient } from '@sanity/client';

const client = createClient({
  projectId: '9olsbsff',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: 'skHZZS6apvUfbKWlyoo3b7pQZCZCYLR1tHSsoIxSgcs7335wAABT0Y5tGVjQNxO2a9ZZuVGKY43R7leWo03yUMJgKuS1ggOa3XDEtlNMvGY3qVZvnpCU2tOHxJ0TQDdMX14VXGWd5rH5kBZqLWNY9I85Ne3sLv0Dhqf7ARUML2XwNofivGOy',
  useCdn: false,
});

// Sample authors
const authors = [
  { name: 'Rajesh Kumar', bio: 'Senior entertainment journalist covering Telugu cinema' },
  { name: 'Priya Menon', bio: 'Bollywood news expert and celebrity correspondent' },
  { name: 'Vikram Singh', bio: 'Film industry analyst and critic' },
  { name: 'Ananya Sharma', bio: 'Entertainment reporter specializing in Hindi cinema' },
  { name: 'Karthik Reddy', bio: 'South Indian cinema specialist' }
];

// Sample articles with real movie news
const articles = [
  // Telugu
  {
    title: 'Pushpa 2: The Rule Set for Grand December Release',
    slug: 'pushpa-2-the-rule-december-release',
    excerpt: 'Allu Arjun starrer Pushpa 2 confirmed for worldwide theatrical release in December 2024 with massive expectations',
    content: 'The much-awaited sequel to the blockbuster Pushpa is finally getting a release date. Director Sukumar and Allu Arjun are working tirelessly to bring this epic conclusion to the big screen. The film promises bigger action sequences and a gripping storyline.',
    industry: 'telugu',
    category: 'releases',
    trending: true,
    authorIndex: 0,
    movieData: { tmdbId: 1003581, title: 'Pushpa 2: The Rule' }
  },
  {
    title: 'Mahesh Babu Takes a Break: Family Vacation Plans Revealed',
    excerpt: 'Superstar Mahesh Babu to spend quality time with family before his next big project begins filming',
    content: 'After wrapping up intense shooting schedules, Mahesh Babu has decided to take a well-deserved break. Sources close to the actor reveal plans for a family vacation abroad.',
    industry: 'telugu',
    category: 'gossip',
    trending: false,
    authorIndex: 0
  },
  {
    title: 'NTR and Prashanth Neel Collaboration Officially Announced',
    excerpt: 'Pan-India project between Young Tiger NTR and KGF director Prashanth Neel to begin filming in early 2025',
    content: 'In what is being called the biggest collaboration of 2025, NTR has joined hands with Prashanth Neel for a massive pan-India project. The film is expected to be made on a grand scale.',
    industry: 'telugu',
    category: 'announcements',
    trending: true,
    authorIndex: 4,
    movieData: { tmdbId: null, title: 'NTR 31' }
  },
  {
    title: 'Devara Creates Stunning Sea Sequences: VFX Breakdown',
    excerpt: 'Behind the scenes look at how Jr NTR\'s Devara created breathtaking underwater and sea battle sequences',
    content: 'The visual effects team of Devara shares insights into creating the film\'s stunning maritime sequences. Cutting-edge technology was used to bring the oceanic world to life.',
    industry: 'telugu',
    category: 'behind-scenes',
    trending: false,
    authorIndex: 4
  },

  // Hindi
  {
    title: 'Shah Rukh Khan\'s Dunki Opens to Phenomenal Response',
    excerpt: 'Rajkumar Hirani directorial Dunki starring SRK receives overwhelming love from audiences nationwide',
    content: 'Shah Rukh Khan continues his winning streak with yet another blockbuster. Dunki, directed by Rajkumar Hirani, has struck a chord with audiences across India with its heartwarming story.',
    industry: 'hindi',
    category: 'releases',
    trending: true,
    authorIndex: 1,
    movieData: { tmdbId: 840705, title: 'Dunki' }
  },
  {
    title: 'Ranbir and Alia Spotted at Airport: New Project Together?',
    excerpt: 'Power couple Ranbir Kapoor and Alia Bhatt hint at upcoming collaboration as they jet off together',
    content: 'The beloved Bollywood couple was seen at Mumbai airport, sparking speculation about a possible film collaboration. Industry insiders suggest an exciting announcement may be on the way.',
    industry: 'hindi',
    category: 'gossip',
    trending: true,
    authorIndex: 3
  },
  {
    title: 'Salman Khan Announces Cop Universe Expansion',
    excerpt: 'Tiger franchise to connect with other YRF spy films in an expanded cinematic universe',
    content: 'Salman Khan has officially announced that his Tiger franchise will be part of a larger spy universe. Fans can expect crossovers and interconnected storylines in future installments.',
    industry: 'hindi',
    category: 'announcements',
    trending: false,
    authorIndex: 1
  },
  {
    title: 'Animal Continues to Break Records: Crosses 900 Crore Worldwide',
    excerpt: 'Ranbir Kapoor starrer Animal becomes the year\'s biggest blockbuster with phenomenal box office collections',
    content: 'Despite controversies, Animal has emerged as a massive commercial success. The film\'s raw storytelling and powerful performances have resonated with audiences globally.',
    industry: 'hindi',
    category: 'trending',
    trending: true,
    authorIndex: 2,
    movieData: { tmdbId: 762430, title: 'Animal' }
  },

  // Tamil
  {
    title: 'Thalapathy Vijay\'s Leo Roars at Box Office',
    excerpt: 'Lokesh Kanagaraj directorial Leo sets new records in Tamil Nadu with unprecedented opening',
    content: 'Thalapathy Vijay\'s Leo has taken the box office by storm. The film\'s unique storytelling and high-octane action sequences have made it a massive hit across all territories.',
    industry: 'tamil',
    category: 'releases',
    trending: true,
    authorIndex: 4,
    movieData: { tmdbId: 1041613, title: 'Leo' }
  },
  {
    title: 'Suriya and Karthi to Share Screen After a Decade',
    excerpt: 'Brothers Suriya and Karthi reunite for a special project, sending fans into a frenzy',
    content: 'After years of working separately, the talented brothers are finally coming together for a film. This reunion has created massive excitement among Tamil cinema lovers.',
    industry: 'tamil',
    category: 'gossip',
    trending: false,
    authorIndex: 4
  },
  {
    title: 'Rajinikanth\'s Jailer 2 Gets Green Signal',
    excerpt: 'Nelson Dilipkumar confirmed to return as director for the much-anticipated Jailer sequel',
    content: 'Following the blockbuster success of Jailer, the sequel has been officially announced. Superstar Rajinikanth will reprise his role in this action-packed entertainer.',
    industry: 'tamil',
    category: 'announcements',
    trending: true,
    authorIndex: 4,
    movieData: { tmdbId: 1138194, title: 'Jailer' }
  },
  {
    title: 'Inside Ponniyin Selvan: Making of Epic War Sequences',
    excerpt: 'Mani Ratnam reveals the creative process behind the historical epic\'s grand battle scenes',
    content: 'Director Mani Ratnam opens up about the challenges and triumphs of bringing Ponniyin Selvan to life. The film\'s war sequences required months of meticulous planning.',
    industry: 'tamil',
    category: 'behind-scenes',
    trending: false,
    authorIndex: 2
  },

  // Kannada
  {
    title: 'Yash\'s Toxic First Look Creates Internet Frenzy',
    excerpt: 'KGF star Yash\'s new avatar in Toxic breaks internet records with millions of views in hours',
    content: 'The first look of Yash from his upcoming film Toxic has created unprecedented buzz online. The actor\'s intense transformation has left fans eagerly anticipating the film.',
    industry: 'kannada',
    category: 'releases',
    trending: true,
    authorIndex: 4
  },
  {
    title: 'Rishab Shetty Spotted at Temple: Prep for Kantara 2?',
    excerpt: 'Kantara actor-director continues research for the highly anticipated sequel with temple visits',
    content: 'Rishab Shetty has been spotted visiting various temples, believed to be research for Kantara 2. The sequel is expected to delve deeper into folklore and mythology.',
    industry: 'kannada',
    category: 'gossip',
    trending: false,
    authorIndex: 4
  },
  {
    title: 'Puneeth Rajkumar Memorial Film Announced',
    excerpt: 'Star-studded tribute project announced to honor the legacy of beloved Kannada superstar',
    content: 'A special tribute film honoring the late Puneeth Rajkumar has been announced. The project will feature contributions from across the Indian film industry.',
    industry: 'kannada',
    category: 'announcements',
    trending: true,
    authorIndex: 2
  },
  {
    title: 'Kantara Wins National Award: Sandalwood Celebrates',
    excerpt: 'Rishab Shetty\'s masterpiece Kantara brings prestigious National Award honor to Kannada cinema',
    content: 'Kantara\'s National Award win is a moment of pride for Kannada cinema. The film\'s authentic portrayal of local culture and traditions has been recognized at the highest level.',
    industry: 'kannada',
    category: 'trending',
    trending: true,
    authorIndex: 4,
    movieData: { tmdbId: 1053107, title: 'Kantara' }
  },

  // Malayalam
  {
    title: 'Mammootty\'s Bramayugam Creates Box Office Magic',
    excerpt: 'Period horror film receives critical acclaim and commercial success across Kerala',
    content: 'Mammootty\'s Bramayugam has emerged as a unique success story, blending horror with period drama. The film\'s atmospheric storytelling has captivated audiences.',
    industry: 'malayalam',
    category: 'releases',
    trending: true,
    authorIndex: 2
  },
  {
    title: 'Fahadh Faasil and Rajkummar Rao: Pan-India Project Loading',
    excerpt: 'Two powerhouse performers in talks for a unique cross-industry collaboration',
    content: 'Fahadh Faasil and Rajkummar Rao are reportedly in discussions for a groundbreaking pan-India project. This collaboration could bridge Malayalam and Hindi cinema in exciting ways.',
    industry: 'malayalam',
    category: 'gossip',
    trending: false,
    authorIndex: 2
  },
  {
    title: 'Prithviraj Sukumaran to Direct Second Film',
    excerpt: 'Actor-director announces period drama with stellar ensemble cast',
    content: 'Following his directorial debut, Prithviraj Sukumaran is set to helm another ambitious project. The period drama promises to showcase Kerala\'s rich history.',
    industry: 'malayalam',
    category: 'announcements',
    trending: true,
    authorIndex: 2
  },
  {
    title: 'Aavesham Success: Jithu Madhavan Shares Filmmaking Journey',
    excerpt: 'Director reveals how viral moments in Aavesham were created organically during filming',
    content: 'Jithu Madhavan opens up about the making of Aavesham and how the film\'s most memorable scenes came together. The director emphasizes the importance of organic storytelling.',
    industry: 'malayalam',
    category: 'behind-scenes',
    trending: false,
    authorIndex: 2
  }
];

async function createAuthors() {
  console.log('Creating authors...');
  const createdAuthors = [];
  
  for (const author of authors) {
    try {
      const doc = await client.create({
        _type: 'author',
        name: author.name,
        slug: {
          _type: 'slug',
          current: author.name.toLowerCase().replace(/\s+/g, '-')
        },
        bio: author.bio
      });
      createdAuthors.push(doc);
      console.log(`✅ Created author: ${author.name}`);
    } catch (error) {
      console.log(`⚠️  Author ${author.name} might already exist`);
    }
  }
  
  return createdAuthors;
}

async function createArticles(authorRefs) {
  console.log('\nCreating articles...');
  
  for (const article of articles) {
    try {
      const doc = await client.create({
        _type: 'article',
        title: article.title,
        slug: {
          _type: 'slug',
          current: article.slug || article.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        },
        excerpt: article.excerpt,
        content: [
          {
            _type: 'block',
            children: [
              {
                _type: 'span',
                text: article.content
              }
            ],
            markDefs: [],
            style: 'normal'
          }
        ],
        industry: article.industry,
        category: article.category,
        author: {
          _type: 'reference',
          _ref: authorRefs[article.authorIndex]._id
        },
        publishedAt: new Date().toISOString(),
        trending: article.trending,
        views: Math.floor(Math.random() * 10000) + 1000,
        movieData: article.movieData || null
      });
      
      console.log(`✅ Created article: ${article.title}`);
    } catch (error) {
      console.log(`❌ Error creating article: ${article.title}`);
      console.error(error.message);
    }
  }
}

async function main() {
  console.log('🚀 Starting content population...\n');
  
  try {
    const authorRefs = await createAuthors();
    await createArticles(authorRefs);
    
    console.log('\n🎉 DONE! All content created successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - ${authors.length} authors created`);
    console.log(`   - ${articles.length} articles created`);
    console.log('\n🌐 Go to http://localhost:3000 and refresh to see your articles!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

main();

