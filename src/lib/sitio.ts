// Datos del estudio. null = falta el dato: la página muestra [FALTA] y no inventa nada.
export const SITIO = {
  nombre: 'pm estudio',
  descripcion: 'Estudio de arquitectura y diseño en Mar del Plata. Arq. Mabis Paredes y Arq. Francisca Mazzuchi.',
  direccion: 'Avellaneda 2772',
  ciudad: 'Mar del Plata',
  socias: ['Arq. Mabis Paredes', 'Arq. Francisca Mazzuchi'],
  whatsapp: null as string | null, // solo dígitos, con 549 adelante
  mail: null as string | null,
  instagram: 'pm.arqestudio',
  fotografo: { nombre: 'Francisco Deleonardis', url: null as string | null },
  servicios: ['Reformas', 'Interiorismo', 'Diseño a medida', 'Arquitectura'],
  // false hasta el lanzamiento: noindex en todas las páginas y robots.txt cerrado
  publico: false,
};

export const waLink = (texto: string) =>
  SITIO.whatsapp ? `https://wa.me/${SITIO.whatsapp}?text=${encodeURIComponent(texto)}` : null;

export const num = (n: number) => String(n).padStart(2, '0');
