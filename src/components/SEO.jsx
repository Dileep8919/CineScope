import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = 'CineScope - Your Ultimate Movie News Destination',
  description = 'Breaking news, exclusive gossip, and behind-the-scenes stories from Telugu, Hindi, Tamil, Kannada & Malayalam film industries. Your one-stop destination for Indian cinema updates.',
  keywords = ['movie news', 'bollywood', 'tollywood', 'kollywood', 'sandalwood', 'mollywood', 'indian cinema', 'film industry', 'celebrity gossip', 'movie releases'],
  image = '/og-image.jpg',
  url,
  type = 'website',
  author = 'CineScope',
  publishedTime,
  modifiedTime,
  article = false
}) => {
  const siteUrl = import.meta.env.VITE_APP_URL || 'https://cinescope.vercel.app';
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
  const fullImage = image.startsWith('http') ? image : `${siteUrl}${image}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="author" content={author} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={article ? 'article' : type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:site_name" content="CineScope" />
      
      {article && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {article && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={fullImage} />
      
      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="1 days" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
    </Helmet>
  );
};

// Pre-configured SEO for different page types
export const HomePageSEO = () => (
  <SEO 
    title="CineScope - Latest Indian Movie News | Telugu, Hindi, Tamil, Kannada & Malayalam"
    description="Get the latest movie news, celebrity gossip, and exclusive updates from Indian cinema. Covering Bollywood, Tollywood, Kollywood, Sandalwood & Mollywood."
    keywords={[
      'indian movie news',
      'bollywood news',
      'tollywood news',
      'kollywood news',
      'sandalwood news',
      'mollywood news',
      'telugu cinema',
      'hindi cinema',
      'tamil cinema',
      'kannada cinema',
      'malayalam cinema',
      'movie releases',
      'celebrity gossip',
      'film industry updates'
    ]}
  />
);

export const IndustrySEO = ({ industry }) => {
  const industryNames = {
    telugu: { name: 'Telugu (Tollywood)', full: 'Telugu Cinema News | Tollywood Updates' },
    hindi: { name: 'Hindi (Bollywood)', full: 'Hindi Cinema News | Bollywood Updates' },
    tamil: { name: 'Tamil (Kollywood)', full: 'Tamil Cinema News | Kollywood Updates' },
    kannada: { name: 'Kannada (Sandalwood)', full: 'Kannada Cinema News | Sandalwood Updates' },
    malayalam: { name: 'Malayalam (Mollywood)', full: 'Malayalam Cinema News | Mollywood Updates' }
  };

  const industryInfo = industryNames[industry] || industryNames.telugu;

  return (
    <SEO 
      title={`${industryInfo.full} - CineScope`}
      description={`Latest ${industryInfo.name} movie news, celebrity updates, box office reports, and exclusive film industry stories. Stay updated with ${industry} cinema.`}
      keywords={[
        `${industry} movie news`,
        `${industry} cinema`,
        `${industryInfo.name} updates`,
        'movie releases',
        'celebrity news',
        'box office',
        'film industry'
      ]}
      url={`/${industry}`}
    />
  );
};

export const ArticleSEO = ({ article }) => {
  if (!article) return <SEO />;

  return (
    <SEO 
      title={`${article.title} - CineScope`}
      description={article.excerpt}
      keywords={article.seo?.keywords || [article.industry, article.category, 'movie news']}
      image={article.imageUrl || article.image}
      url={`/article/${article.slug?.current || article._id}`}
      article={true}
      publishedTime={article.publishedAt}
      modifiedTime={article._updatedAt}
      author={article.author?.name || 'CineScope'}
    />
  );
};

export default SEO;

