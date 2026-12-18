const DAY_KEYS = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

const DISPLAY_DAY_ORDER = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export const DAY_LABELS = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

function parseMinutes(hhmm) {
  if (!hhmm || typeof hhmm !== 'string') return null;
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

export function formatTime12h(hhmm) {
  if (!hhmm || typeof hhmm !== 'string') return '';
  const [rawH, rawM] = hhmm.split(':').map(Number);
  if (Number.isNaN(rawH) || Number.isNaN(rawM)) return hhmm;
  const suffix = rawH >= 12 ? 'PM' : 'AM';
  const hour12 = rawH % 12 === 0 ? 12 : rawH % 12;
  const mins = String(rawM).padStart(2, '0');
  return `${hour12}:${mins} ${suffix}`;
}

export function formatDayRange(dayConfig) {
  if (!dayConfig || dayConfig.isClosed) return 'Closed';
  return `${formatTime12h(dayConfig.open)} – ${formatTime12h(dayConfig.close)}`;
}

function getZonedDayAndMinutes(timezone, date) {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone || 'Asia/Kolkata',
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const weekday = parts.find((p) => p.type === 'weekday')?.value?.toLowerCase();
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const normalizedHour = hour === 24 ? 0 : hour;
    return {
      dayKey: DAY_KEYS.includes(weekday) ? weekday : DAY_KEYS[date.getDay()],
      minutes: normalizedHour * 60 + minute,
    };
  } catch {
    return {
      dayKey: DAY_KEYS[date.getDay()],
      minutes: date.getHours() * 60 + date.getMinutes(),
    };
  }
}

export function getShopOpenStatus(businessHours, now = new Date()) {
  const schedule = businessHours?.schedule || {};
  const timezone = businessHours?.timezone || 'Asia/Kolkata';
  const { dayKey, minutes } = getZonedDayAndMinutes(timezone, now);
  const todayConfig = schedule[dayKey];

  let isOpen = false;
  let detail = 'Hours not listed';

  if (todayConfig && !todayConfig.isClosed) {
    const openMins = parseMinutes(todayConfig.open);
    const closeMins = parseMinutes(todayConfig.close);
    if (openMins !== null && closeMins !== null) {
      if (minutes >= openMins && minutes < closeMins) {
        isOpen = true;
        detail = `Closes at ${formatTime12h(todayConfig.close)}`;
      } else if (minutes < openMins) {
        detail = `Opens today at ${formatTime12h(todayConfig.open)}`;
      } else {
        detail = `Closed • Opens tomorrow`;
      }
    }
  } else if (todayConfig?.isClosed) {
    detail = 'Closed today';
  }

  const orderedDays = DISPLAY_DAY_ORDER.map((key) => ({
    key,
    label: DAY_LABELS[key],
    isToday: key === dayKey,
    config: schedule[key] || { isClosed: true },
    formatted: formatDayRange(schedule[key]),
  }));

  return {
    isOpen,
    label: isOpen ? 'Open Now' : 'Closed Now',
    detail,
    todayKey: dayKey,
    todayRange: formatDayRange(todayConfig),
    orderedDays,
  };
}
