import { env } from "cloudflare:workers";
import type { Admitida } from "../interfaces/admitida";

const FECHA_CARTA = "sábado 2 de enero de 2027 a las 23:59 hrs";
const FECHA_GRUPO = "sábado 2 de enero de 2027 a las 23:59 hrs";
const SITIO = "https://humanamente-lider.org";

const DOCS = {
  menor: ["PERMISO DE USO DE IMAGEN E INFORMACIÓN.docx", "Carta a Firmar.docx"],
  adulta: ["Carta a Firmar.docx"],
};

async function enviar(clave: string, correo: object) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": clave, // evita duplicados si recargan
    },
    body: JSON.stringify({ from: "Humanamente LÍDER <equipo@humanamente-lider.org>", ...correo }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export async function enviarRespuesta(p: Admitida, respuesta: "acepto" | "rechazo") {
  if (respuesta === "acepto") {
    const menor = p.tipo === "menor";
    if (menor && !p.correoTutor) throw new Error("Falta el correo del tutor");
    await enviar(`bienvenida/${p.codigo}`, {
      to: [p.correo],
      cc: menor ? [p.correoTutor] : undefined,
      reply_to: env.EQUIPO_EMAIL,
      subject: "Bienvenida a Humanamente LÍDER 💛",
      html: `<p>¡Gracias por aceptar, ${p.nombre}!</p>
<p>${menor ? "Pide a tu mamá, papá o tutor que lea y firme los documentos adjuntos." : "Lee y firma el documento adjunto."}
Envía todo firmado respondiendo este correo antes del <b>${FECHA_CARTA}</b>.</p>
<p><a href="${env.GRUPO_LINK}">Únete al grupo de contacto</a> a más tardar el <b>${FECHA_GRUPO}</b>.</p>
<p><img src="${SITIO}/correo/banner.png" width="600" style="max-width:100%;height:auto" alt="Equipo Humanamente LÍDER"></p>`,
      attachments: DOCS[p.tipo].map((filename) => ({
        filename,
        path: `${SITIO}/documentos/${filename}`,
      })),
    });
  }
  await enviar(`aviso/${p.codigo}/${respuesta}`, {
    to: [env.EQUIPO_EMAIL],
    subject: `${p.nombre} respondió: ${respuesta === "acepto" ? "Acepto" : "No puede"}`,
    text: `${p.nombre} (${p.correo}) respondió: ${respuesta}`,
  });
}