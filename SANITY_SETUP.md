# 🎨 Sanity CMS Setup Guide for CineScope

## Step-by-Step Setup Instructions

### 1. Create Sanity Account & Project

1. **Visit:** https://www.sanity.io/
2. **Sign Up** (free account - no credit card required)
3. **Create New Project:**
   - Click "Create new project"
   - Project name: `CineScope`
   - Dataset: `production`
   - Region: Choose closest to you

4. **Get Your Credentials:**
   - Project ID: Found in project settings
   - Dataset: `production` (default)
   - API Token: Create in Settings → API → Tokens (needs write access)

### 2. Configure Sanity CLI

```bash
# Install Sanity CLI globally
npm install -g @sanity/cli

# Login to Sanity
sanity login

# Initialize Sanity in project (optional - schemas provided)
# cd Movienews
# sanity init
```

### 3. Create Sanity Studio (Content Management)

Create a new folder `sanity-studio` in your project root:

```bash
cd /Users/dgurrapu/Movienews
mkdir sanity-studio
cd sanity-studio
sanity init
```

When prompted:
- Use existing project: **Yes** (select CineScope)
- Use default dataset: **production**
- Project output path: **Current folder**
- Select template: **Clean project**

### 4. Define Content Schemas

Create these files in `sanity-studio/schemas/`:

#### `sanity-studio/schemas/article.js`

```javascript
export default {
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required().max(200)
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required().max(300)
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        {
          type: 'block'
        },
        {
          type: 'image',
          fields: [
            {
              name: 'caption',
              type: 'string',
              title: 'Caption'
            }
          ]
        }
      ]
    },
    {
      name: 'image',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'industry',
      title: 'Industry',
      type: 'string',
      options: {
        list: [
          {title: 'Telugu', value: 'telugu'},
          {title: 'Hindi', value: 'hindi'},
          {title: 'Tamil', value: 'tamil'},
          {title: 'Kannada', value: 'kannada'},
          {title: 'Malayalam', value: 'malayalam'}
        ]
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'New Releases', value: 'releases'},
          {title: 'Celebrity Gossip', value: 'gossip'},
          {title: 'Announcements', value: 'announcements'},
          {title: 'Behind the Scenes', value: 'behind-scenes'},
          {title: 'Trending', value: 'trending'}
        ]
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{type: 'author'}]
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      validation: Rule => Rule.required()
    },
    {
      name: 'trending',
      title: 'Trending',
      type: 'boolean',
      description: 'Mark as trending article',
      initialValue: false
    },
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Feature on homepage',
      initialValue: false
    },
    {
      name: 'views',
      title: 'Views',
      type: 'number',
      initialValue: 0,
      readOnly: true
    },
    {
      name: 'movieData',
      title: 'Movie Data',
      type: 'object',
      fields: [
        {
          name: 'tmdbId',
          title: 'TMDB ID',
          type: 'number',
          description: 'Movie ID from TheMovieDB'
        },
        {
          name: 'title',
          title: 'Movie Title',
          type: 'string'
        },
        {
          name: 'releaseDate',
          title: 'Release Date',
          type: 'date'
        },
        {
          name: 'rating',
          title: 'Rating',
          type: 'number'
        }
      ]
    },
    {
      name: 'sourceUrl',
      title: 'Source URL',
      type: 'url',
      description: 'Original source of the news (if aggregated)'
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        {
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string'
        },
        {
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          rows: 3
        },
        {
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{type: 'string'}]
        }
      ]
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'industry',
      media: 'image'
    }
  }
}
```

#### `sanity-studio/schemas/author.js`

```javascript
export default {
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96
      }
    },
    {
      name: 'avatar',
      title: 'Avatar',
      type: 'image',
      options: {
        hotspot: true
      }
    },
    {
      name: 'bio',
      title: 'Bio',
      type: 'text',
      rows: 4
    },
    {
      name: 'social',
      title: 'Social Media',
      type: 'object',
      fields: [
        {name: 'twitter', title: 'Twitter', type: 'url'},
        {name: 'instagram', title: 'Instagram', type: 'url'},
        {name: 'linkedin', title: 'LinkedIn', type: 'url'}
      ]
    }
  ],
  preview: {
    select: {
      title: 'name',
      media: 'avatar'
    }
  }
}
```

#### `sanity-studio/schemas/index.js`

```javascript
import article from './article'
import author from './author'

export const schemaTypes = [article, author]
```

#### `sanity-studio/sanity.config.js`

```javascript
import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'

export default defineConfig({
  name: 'default',
  title: 'CineScope',

  projectId: 'your_project_id', // Replace with your project ID
  dataset: 'production',

  plugins: [deskTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
```

### 5. Deploy Sanity Studio

```bash
cd sanity-studio
npm install
npm run dev  # Test locally at localhost:3333
```

To deploy studio to Sanity Cloud:
```bash
sanity deploy
```

Choose a studio hostname (e.g., `cinescope-studio`) → Access at: https://cinescope-studio.sanity.studio

### 6. Add Environment Variables to Your App

Update `.env.local` in your main project:

```bash
VITE_SANITY_PROJECT_ID=your_actual_project_id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_write_token_here
```

### 7. Create Sample Content

1. Open Sanity Studio (https://your-studio.sanity.studio)
2. Create a few authors first
3. Create 10-15 articles with:
   - Compelling titles
   - Good excerpts
   - Images (upload or use URLs)
   - Correct industry and category
   - Mark some as trending

### 8. Test the Integration

```bash
cd /Users/dgurrapu/Movienews
npm run dev
```

Visit http://localhost:3000 - you should see your Sanity articles!

---

## 📝 Sample Article Data (For Quick Start)

Use this to create your first few articles:

### Telugu - Releases
- **Title:** "Pushpa 2: The Rule - Pan India Release Date Announced"
- **Excerpt:** "Allu Arjun's most anticipated sequel set for grand theatrical release"
- **Industry:** Telugu
- **Category:** releases
- **Trending:** Yes

### Hindi - Gossip
- **Title:** "Shah Rukh Khan Spotted at Airport: Family Vacation or Next Film Shoot?"
- **Excerpt:** "King Khan leaves Mumbai amid speculation about upcoming project"
- **Industry:** Hindi
- **Category:** gossip
- **Trending:** Yes

### Tamil - Announcements
- **Title:** "Thalapathy 68: Vijay Teams Up with Venkat Prabhu"
- **Excerpt:** "Official announcement confirms collaboration for next big project"
- **Industry:** Tamil
- **Category:** announcements
- **Trending:** No

---

## 🔧 Troubleshooting

### Issue: "Project ID not found"
**Solution:** Double-check your `.env.local` file has correct VITE_SANITY_PROJECT_ID

### Issue: "No articles showing"
**Solution:** 
1. Confirm articles are published (not drafts) in Sanity Studio
2. Check browser console for errors
3. Verify API token has read permissions

### Issue: "Images not loading"
**Solution:** Sanity images need to be uploaded through the studio, not external URLs in the image field

---

## 🎉 You're All Set!

Once configured, your CineScope platform will:
- ✅ Fetch real articles from Sanity CMS
- ✅ Display proper images from Sanity CDN
- ✅ Update content without code changes
- ✅ Support unlimited articles and authors
- ✅ Be production-ready!

**Next:** Configure TMDB API (see TMDB_SETUP.md) for movie poster integration.

