import type { Dia, Horario, Tramo } from '@/config/tipos';

export type EstadoSede = 'abierta' | 'cerrada' | 'sin-confirmar';

const DIAS_EN: Record<string, Dia> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const DIAS_LARGOS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

const formatoBogota = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Bogota',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function minutos(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function ahoraEnBogota(ahora: Date): { dia: Dia; min: number } {
  const partes = Object.fromEntries(formatoBogota.formatToParts(ahora).map((p) => [p.type, p.value]));
  return { dia: DIAS_EN[partes.weekday], min: Number(partes.hour) * 60 + Number(partes.minute) };
}

function tramosDe(h: Horario): Tramo[] {
  return h.tramos ?? (h.dias ? [{ dias: h.dias, abre: h.abre, cierra: h.cierra }] : []);
}

function abiertaEnTramo(t: Tramo, dia: Dia, min: number): boolean {
  const abre = minutos(t.abre);
  const cierra = minutos(t.cierra);
  if (cierra > abre) return t.dias.includes(dia) && min >= abre && min < cierra;
  // Turno que cruza la medianoche: la madrugada pertenece al día anterior.
  if (min >= abre && t.dias.includes(dia)) return true;
  return min < cierra && t.dias.includes(((dia + 6) % 7) as Dia);
}

/** true si no hay días u horas confirmados (no depende de la hora actual). */
export function sinConfirmar(h: Horario): boolean {
  return Boolean(h.horaSinConfirmar) || (!h.dias && !h.tramos);
}

export function estadoSede(h: Horario, ahora: Date): EstadoSede {
  if (sinConfirmar(h)) return 'sin-confirmar';
  const { dia, min } = ahoraEnBogota(ahora);
  return tramosDe(h).some((t) => abiertaEnTramo(t, dia, min)) ? 'abierta' : 'cerrada';
}

/** "En función hasta las 22:00", "Telón abajo · abre hoy a las 12:00" u "Horario por confirmar". */
export function textoFuncion(h: Horario, ahora: Date): string {
  if (sinConfirmar(h)) return 'Horario por confirmar';
  const { dia, min } = ahoraEnBogota(ahora);
  const tramos = tramosDe(h);
  const abierto = tramos.find((t) => abiertaEnTramo(t, dia, min));
  if (abierto) return `En función hasta las ${abierto.cierra === '24:00' ? '00:00' : abierto.cierra}`;
  for (let salto = 0; salto < 7; salto++) {
    const d = ((dia + salto) % 7) as Dia;
    const proximos = tramos
      .filter((t) => t.dias.includes(d) && (salto > 0 || minutos(t.abre) > min))
      .sort((a, b) => minutos(a.abre) - minutos(b.abre));
    if (proximos.length) {
      const cuando = salto === 0 ? 'hoy' : salto === 1 ? 'mañana' : `el ${DIAS_LARGOS[d]}`;
      return `Telón abajo · abre ${cuando} a las ${proximos[0].abre}`;
    }
  }
  return 'Telón abajo';
}

function capitalizar(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** [0,1,2,3,4] → "dom a jue"; [5,6] → "vie y sáb"; [1,3] → "lun, mié". */
function textoDias(dias: Dia[]): string {
  const orden = [...dias].sort((a, b) => a - b);
  const consecutivos = orden.every((d, i) => i === 0 || d === orden[i - 1] + 1);
  if (orden.length === 7) return 'todos los días';
  if (consecutivos && orden.length > 2) return `${DIAS_CORTOS[orden[0]]} a ${DIAS_CORTOS[orden[orden.length - 1]]}`;
  if (orden.length === 2) return `${DIAS_CORTOS[orden[0]]} y ${DIAS_CORTOS[orden[1]]}`;
  return orden.map((d) => DIAS_CORTOS[d]).join(', ');
}

/** Horario en 24 h: "Dom a jue 12:00 – 22:00 · Vie y sáb 12:00 – 23:00". */
export function textoHorario(h: Horario): string {
  if (sinConfirmar(h)) return 'Horario por confirmar';
  return tramosDe(h).map((t) => `${capitalizar(textoDias(t.dias))} ${t.abre} – ${t.cierra}`).join(' · ');
}
