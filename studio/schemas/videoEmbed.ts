import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'videoEmbed',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'URL Video',
      type: 'url',
      description: 'Link YouTube atau Vimeo (contoh: https://youtube.com/watch?v=xxx)',
      validation: (Rule) =>
        Rule.required()
          .uri({
            scheme: ['http', 'https'],
          })
          .error('Masukkan URL video yang valid'),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail Video',
      type: 'image',
      description: 'Gambar preview untuk video ini (opsional)',
      options: {
        hotspot: true,
      },
    }),
  ],
  preview: {
    select: {
      url: 'url',
      media: 'thumbnail',
    },
    prepare({url, media}) {
      return {
        title: 'Video',
        subtitle: url,
        media,
      }
    },
  },
})
