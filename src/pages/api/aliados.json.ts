import type {Aliado} from '../../interfaces/aliados';
import { datos } from '../../data/aliados-data';

export async function GET(): Promise<Response> {
  const respuesta: Aliado[] = datos;
  
  return new Response(JSON.stringify(respuesta), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}