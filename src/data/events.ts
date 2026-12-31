export interface EventWindow {
  hour: number;
  minute: number;
  durationMinutes: number;
}

export interface ScheduledEvent {
  id: string;
  name: string;
  description: string;
  locationHint: string;
  timezone: string;
  windows: EventWindow[];
}

export type EventOccurrenceStatus = 'active' | 'upcoming';

export interface EventOccurrence {
  event: ScheduledEvent;
  status: EventOccurrenceStatus;
  startsAt: Date;
  endsAt: Date;
}

export interface EventCardCopy {
  label: string;
  time: string;
  title: string;
  subtitle: string;
}

/** Hora del map-server: America/Bogota (UTC−5). */
export const SERVER_EVENT_TIMEZONE = 'America/Bogota';

export const scheduledEvents: ScheduledEvent[] = [
  {
    id: 'einar-carretero',
    name: 'Einar el Carretero',
    description: 'Monedas perdidas en campos',
    locationHint: 'Alberta',
    timezone: SERVER_EVENT_TIMEZONE,
    windows: [
      { hour: 0, minute: 0, durationMinutes: 30 },
      { hour: 9, minute: 0, durationMinutes: 30 },
      { hour: 12, minute: 0, durationMinutes: 30 },
      { hour: 15, minute: 0, durationMinutes: 30 },
      { hour: 18, minute: 0, durationMinutes: 30 },
    ],
  },
  {
    id: 'mina-einbech',
    name: 'Mina de Einbech',
    description: 'Vetas abiertas en la galería profunda',
    locationHint: 'Einbech',
    timezone: SERVER_EVENT_TIMEZONE,
    windows: [
      { hour: 7, minute: 0, durationMinutes: 45 },
      { hour: 13, minute: 0, durationMinutes: 45 },
      { hour: 21, minute: 0, durationMinutes: 45 },
    ],
  },
];

function zonedParts(
  date: Date,
  timeZone: string
): { year: number; month: number; day: number; hour: number; minute: number; second: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? '0');

  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour'),
    minute: get('minute'),
    second: get('second'),
  };
}

/** Instant UTC for a civil wall-clock time in `timeZone`. */
function zonedDateTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
  timeZone: string
): Date {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
  const asZoned = zonedParts(new Date(utcGuess), timeZone);
  const asZonedMs = Date.UTC(
    asZoned.year,
    asZoned.month - 1,
    asZoned.day,
    asZoned.hour,
    asZoned.minute,
    asZoned.second
  );
  const desiredMs = Date.UTC(year, month - 1, day, hour, minute, second);
  return new Date(utcGuess + (desiredMs - asZonedMs));
}

function addCalendarDays(
  year: number,
  month: number,
  day: number,
  delta: number
): { year: number; month: number; day: number } {
  const base = new Date(Date.UTC(year, month - 1, day + delta));
  return {
    year: base.getUTCFullYear(),
    month: base.getUTCMonth() + 1,
    day: base.getUTCDate(),
  };
}

function formatClock(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('es-CO', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

function sameCalendarDay(a: Date, b: Date, timeZone: string): boolean {
  const ap = zonedParts(a, timeZone);
  const bp = zonedParts(b, timeZone);
  return ap.year === bp.year && ap.month === bp.month && ap.day === bp.day;
}

function isTomorrow(from: Date, target: Date, timeZone: string): boolean {
  const fp = zonedParts(from, timeZone);
  const next = addCalendarDays(fp.year, fp.month, fp.day, 1);
  const tp = zonedParts(target, timeZone);
  return next.year === tp.year && next.month === tp.month && next.day === tp.day;
}

function formatRelativeCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (hours > 0 && minutes > 0) return `en ${hours} h ${minutes} min`;
  if (hours > 0) return `en ${hours} h`;
  if (minutes > 0) return `en ${minutes} min`;
  return 'en menos de 1 min';
}

function windowOccurrence(
  event: ScheduledEvent,
  day: { year: number; month: number; day: number },
  window: EventWindow
): { startsAt: Date; endsAt: Date } {
  const startsAt = zonedDateTimeToUtc(
    day.year,
    day.month,
    day.day,
    window.hour,
    window.minute,
    0,
    event.timezone
  );
  const endsAt = new Date(startsAt.getTime() + window.durationMinutes * 60_000);
  return { startsAt, endsAt };
}

/** Active window if any; otherwise the soonest upcoming across all scheduled events. */
export function getEventOccurrence(now: Date = new Date()): EventOccurrence | null {
  if (scheduledEvents.length === 0) return null;

  let active: EventOccurrence | null = null;
  let upcoming: EventOccurrence | null = null;

  for (const event of scheduledEvents) {
    const parts = zonedParts(now, event.timezone);
    const today = { year: parts.year, month: parts.month, day: parts.day };

    for (let dayOffset = 0; dayOffset <= 1; dayOffset++) {
      const day = addCalendarDays(today.year, today.month, today.day, dayOffset);
      for (const window of event.windows) {
        const { startsAt, endsAt } = windowOccurrence(event, day, window);

        if (now >= startsAt && now < endsAt) {
          const candidate: EventOccurrence = { event, status: 'active', startsAt, endsAt };
          if (!active || startsAt < active.startsAt) active = candidate;
          continue;
        }

        if (now < startsAt) {
          const candidate: EventOccurrence = { event, status: 'upcoming', startsAt, endsAt };
          if (!upcoming || startsAt < upcoming.startsAt) upcoming = candidate;
        }
      }
    }
  }

  return active ?? upcoming;
}

export function formatEventCard(occurrence: EventOccurrence, now: Date = new Date()): EventCardCopy {
  const { event, status, startsAt, endsAt } = occurrence;
  const clock = formatClock(startsAt, event.timezone);
  const endClock = formatClock(endsAt, event.timezone);
  const subtitle = `${event.description} · ${event.locationHint}`;

  if (status === 'active') {
    return {
      label: 'En curso',
      time: `termina ${endClock}`,
      title: event.name,
      subtitle,
    };
  }

  let dayLabel: string;
  if (sameCalendarDay(now, startsAt, event.timezone)) {
    dayLabel = `Hoy ${clock}`;
  } else if (isTomorrow(now, startsAt, event.timezone)) {
    dayLabel = `Mañana ${clock}`;
  } else {
    const weekday = new Intl.DateTimeFormat('es-CO', {
      timeZone: event.timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(startsAt);
    dayLabel = weekday;
  }

  return {
    label: 'Próximo Evento',
    time: `${dayLabel} · ${formatRelativeCountdown(startsAt.getTime() - now.getTime())}`,
    title: event.name,
    subtitle,
  };
}
