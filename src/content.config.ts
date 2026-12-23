import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un archivo por obra en src/content/obras/<slug>.md, con sus fotos en src/content/obras/<slug>/.
// Un dato en null se muestra como [FALTA] en la página: no se inventa.
const obras = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/obras' }),
  schema: ({ image }) => {
    const foto = z.object({
      src: image(),
      alt: z.string(),
      // pleno = a sangre y a pantalla completa; el número = columnas de 12 que ocupa
      ancho: z.union([z.literal('pleno'), z.number().int().min(3).max(12)]).default(6),
      op: z.string().default('50% 50%'),
      opm: z.string().optional(),
    });
    return z.object({
      bajada: z.string().nullable().default(null),
    nombre: z.string(),
      orden: z.number().int(),
      tipo: z.enum(['Arquitectura', 'Interiorismo', 'Reforma', 'Diseño a medida']),
      estado: z.enum(['Terminado', 'En obra']),
      destacada: z.boolean().default(false),
      barrio: z.string().nullable().default(null),
      barrioConfirmado: z.boolean().default(false),
      anio: z.string().nullable().default(null),
      superficie: z.string().nullable().default(null),
      portada: foto,
      encargo: z.string().nullable().default(null),
      propuesta: z.string().nullable().default(null),
      materiales: z.array(z.object({ k: z.string(), v: z.string().nullable() })).default([]),
      materialesAConfirmar: z.boolean().default(true),
      fotoFecha: z.string(),
      galeria: z.array(foto).default([]),
      proceso: z
        .object({
          antes: foto, antesFecha: z.string(),
          durante: foto, duranteFecha: z.string(),
          despues: foto.optional(), despuesFecha: z.string().optional(),
        })
        .optional(),
      // Pares antes / después tomados desde el mismo punto, ya alineados y del mismo tamaño
      comparador: z.array(z.object({ titulo: z.string(), ancho: z.number().optional(), antes: foto, despues: foto })).default([]),
    });
  },
});

export const collections = { obras };
