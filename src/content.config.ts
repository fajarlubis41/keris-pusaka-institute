import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: z.object({
    kategori: z.string().default('KEGIATAN'),
    judul: z.string(),
    deskripsi: z.string(),
    gambar: z.string(),
    tanggal: z.coerce.date(),
  }),
});

export const collections = { artikel };