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
      name: 'views',
      title: 'Views',
      type: 'number',
      initialValue: 0
    },
    {
      name: 'movieData',
      title: 'Movie Data (Optional)',
      type: 'object',
      fields: [
        {
          name: 'tmdbId',
          title: 'TMDB Movie ID',
          type: 'number',
          description: 'Get ID from themoviedb.org'
        },
        {
          name: 'title',
          title: 'Movie Title',
          type: 'string'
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

