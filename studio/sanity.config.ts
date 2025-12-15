import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'

export default defineConfig({
  name: 'portfolio-studio',
  title: 'Portfolio Studio',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Konten')
          .items([
            S.listItem()
              .title('Karya')
              .schemaType('work')
              .child(
                S.documentTypeList('work')
                  .title('Karya')
                  .defaultOrdering([{field: 'year', direction: 'desc'}])
              ),
            S.listItem()
              .title('Tulisan')
              .schemaType('post')
              .child(
                S.documentTypeList('post')
                  .title('Tulisan')
                  .defaultOrdering([{field: 'publishedAt', direction: 'desc'}])
              ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
