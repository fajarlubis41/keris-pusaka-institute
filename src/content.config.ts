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

const atlet = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/atlet' }),
  schema: z.object({
    nama: z.string(),
    asal: z.string(),
    foto: z.string(),
    urutan: z.number().optional(),
    prestasi: z.array(
      z.object({
        medali: z.enum(['Emas', 'Perak', 'Perunggu']),
        kategori: z.string(),
        kejuaraan: z.string(),
        tahun: z.string(),
        foto: z.string().optional(),
      })
    ),
  }),
});

export const collections = { artikel, atlet };