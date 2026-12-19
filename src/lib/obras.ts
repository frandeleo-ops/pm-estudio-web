import { getCollection, type CollectionEntry } from 'astro:content';
export type Obra = CollectionEntry<'obras'>;
export const obrasOrdenadas = async () => (await getCollection('obras')).sort((a, b) => a.data.orden - b.data.orden);
export const urlObra = (o: Obra) => `/proyectos/${o.id}/`;
export const vtObra = (o: Obra) => `foto-${o.id}`;
