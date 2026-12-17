export type TipoEnlace = 'instagram' | 'tiktok' | 'web' | 'correo';

export interface Enlace {
  tipo: TipoEnlace;
  texto: string;   // lo que se ve en el botón, ej. "@lotustudioo_mx"
  url: string;     // para correo usa "mailto:..."
}

export interface Aliado {
  id: number;
  nombre: string;
  imagen?: string;        // ruta en /public, ej. "/Aliados/lotus-studio.png"
  categorias: string[];   // área de impacto
  ubicacion: string;      // texto visible, ej. "Veracruz, México"
  pais: string;           // para el filtro
  apoyan: string;         // ¿A quiénes apoyan?
  ofrecen: string;        // ¿Qué ofrecen?
  historia: string[];     // párrafos de "Conoce a su(s) fundadora(s)"
  enlaces: Enlace[];
  activo?: boolean;       // false = se oculta sin borrar los datos
}
