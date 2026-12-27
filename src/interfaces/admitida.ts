export interface Admitida {
  codigo: string;
  nombre: string;
  correo: string;
  tipo: "menor" | "adulta";
  correoTutor?: string; // obligatorio si es menor
  imagen: string; // ej. "/cartas/k7m2q9xr4tpa.webp"
}