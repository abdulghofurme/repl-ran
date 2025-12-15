import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'work',
  title: 'Karya',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Judul Karya',
      type: 'string',
      description: 'Masukkan judul untuk karya ini',
      validation: (Rule) => Rule.required().error('Judul karya wajib diisi'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      hidden: true,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'string',
      description: 'Pilih kategori yang sesuai untuk karya ini',
      options: {
        list: [
          {title: 'Banner', value: 'Banner'},
          {title: 'Cover', value: 'Cover'},
          {title: 'Background', value: 'Background'},
          {title: 'Video', value: 'Video'},
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required().error('Kategori wajib dipilih'),
    }),
    defineField({
      name: 'year',
      title: 'Tahun',
      type: 'number',
      description: 'Tahun karya ini dibuat',
      validation: (Rule) =>
        Rule.required()
          .min(1990)
          .max(new Date().getFullYear() + 1)
          .error('Masukkan tahun yang valid'),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Gambar Utama',
      type: 'image',
      description: 'Gambar utama yang akan ditampilkan di halaman karya',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required().error('Gambar utama wajib diunggah'),
    }),
    defineField({
      name: 'gallery',
      title: 'Galeri',
      type: 'array',
      description: 'Tambahkan gambar atau video untuk galeri karya ini',
      of: [
        {
          type: 'image',
          title: 'Gambar',
          options: {
            hotspot: true,
          },
        },
        {
          type: 'videoEmbed',
          title: 'Video',
        },
      ],
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi Singkat',
      type: 'text',
      description: 'Jelaskan secara singkat tentang karya ini',
      rows: 3,
    }),
    defineField({
      name: 'notes',
      title: 'Catatan Pribadi',
      type: 'text',
      description: 'Catatan pribadi tentang proses pembuatan atau inspirasi (opsional)',
      rows: 4,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      year: 'year',
      media: 'thumbnail',
    },
    prepare({title, category, year, media}) {
      return {
        title,
        subtitle: `${category || 'Tanpa kategori'} • ${year || '-'}`,
        media,
      }
    },
  },
  orderings: [
    {
      title: 'Terbaru',
      name: 'yearDesc',
      by: [{field: 'year', direction: 'desc'}],
    },
    {
      title: 'Terlama',
      name: 'yearAsc',
      by: [{field: 'year', direction: 'asc'}],
    },
  ],
})
