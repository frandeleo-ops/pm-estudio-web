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
  // Qué incluye cada servicio (borrador aprobado por Fran el 2026-12-19). falta = dato a confirmar con el estudio.
  serviciosDetalle: {
    'Reformas': { t: 'Renovación de ambientes existentes, del relevamiento a la terminación.' },
    'Interiorismo': { t: 'Distribución, materiales, iluminación y equipamiento de cada espacio.' },
    'Diseño a medida': { t: 'Muebles y piezas diseñados para un lugar y un uso precisos.' },
    'Arquitectura': { t: 'Proyecto de obra nueva y ampliaciones.', falta: 'si incluyen dirección de obra y trámites municipales' },
  } as Record<string, { t: string; falta?: string }>,
  // false hasta el lanzamiento: noindex en todas las páginas y robots.txt cerrado
  publico: false,
};

export const waLink = (texto: string) =>
  SITIO.whatsapp ? `https://wa.me/${SITIO.whatsapp}?text=${encodeURIComponent(texto)}` : null;

// Canal de contacto: WhatsApp si ya está el número; si no, mensaje directo por Instagram.
export const canal = (texto: string) =>
  waLink(texto)
    ? { nombre: 'WhatsApp', href: waLink(texto)! }
    : { nombre: 'Instagram', href: `https://ig.me/m/${SITIO.instagram}` };

export const num = (n: number) => String(n).padStart(2, '0');
