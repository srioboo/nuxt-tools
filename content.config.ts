import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    bookmarks: defineCollection({
      type: 'data',
      source: 'db.json',
      schema: z.object({
        bookmarks: z.array(
          z.object({
            id: z.number(),
            nombre: z.string(),
            direcciones: z.array(
              z.object({
                name: z.string(),
                url: z.string(),
              })
            ),
          })
        ),
      }),
    }),
  },
})
