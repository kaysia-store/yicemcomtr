/** Pazartesi–cumartesi 09:00–20:30, pazar kapalı. Saatler İstanbul. */

export type NextOpening = "laterToday" | "tomorrow" | "monday";

export type MenuClosure = {
  closed: boolean;
  next: NextOpening;
};

const OPEN_MINUTES = 9 * 60;
const CLOSE_MINUTES = 20 * 60 + 30;

function istanbulParts(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Istanbul",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = read("weekday");
  const hour = Number(read("hour"));
  const minute = Number(read("minute"));
  return { weekday, minutes: hour * 60 + minute };
}

export function menuClosure(now = new Date()): MenuClosure {
  const { weekday, minutes } = istanbulParts(now);
  if (weekday === "Sun") return { closed: true, next: "tomorrow" };
  if (minutes < OPEN_MINUTES) return { closed: true, next: "laterToday" };
  if (minutes >= CLOSE_MINUTES) return { closed: true, next: weekday === "Sat" ? "monday" : "tomorrow" };
  return { closed: false, next: "laterToday" };
}
