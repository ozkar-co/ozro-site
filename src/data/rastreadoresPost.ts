import { SERVER_EVENT_TIMEZONE } from './events';

/** Domingo = capital … sábado = ciudad del gran reloj. Cambia a las 00:01. */
const HINTS = [
  'Hoy parece estar por la capital.',
  'Hoy parece estar por la ciudad anexa.',
  'Hoy parece estar por la ciudad mágica.',
  'Hoy parece estar por la ciudad del bosque.',
  'Hoy parece estar por la ciudad del desierto.',
  'Hoy parece estar cerca del puerto.',
  'Hoy parece estar en la ciudad del gran reloj.',
] as const;

function serverClock(now: Date): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
} {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SERVER_EVENT_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? '0');

  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour'),
    minute: get('minute'),
  };
}

/** Día de la semana del puesto activo (0 = domingo), hora del map-server. */
export function rastreadoresPostWeekday(now: Date = new Date()): number {
  const clock = serverClock(now);
  const weekday = new Date(
    Date.UTC(clock.year, clock.month - 1, clock.day)
  ).getUTCDay();
  if (clock.hour === 0 && clock.minute === 0) {
    return (weekday + 6) % 7;
  }
  return weekday;
}

export function rastreadoresTodayHint(now: Date = new Date()): string {
  return HINTS[rastreadoresPostWeekday(now)];
}

export function isRastreadorNpc(id: string): boolean {
  return id === 'liora' || id === 'othman';
}
