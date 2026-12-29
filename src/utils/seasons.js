// Festival calendar: maps a date to the active festival, so seasonal effects
// switch themselves on. Windows are generous on purpose — a festival that
// shows up a few days early feels like a nice touch, one that shows up late
// feels broken.

export const FESTIVALS = {
  // checked in this order, so overlapping windows resolve sensibly: New
  // Year's day beats the tail of the Christmas window (Dec 31 to Jan 1).
  newyear: { name: "New Year", effect: "confetti" },
  christmas: { name: "Christmas", effect: "snow" },
  halloween: { name: "Halloween", effect: "embers" },
  valentines: { name: "Valentine's Day", effect: "hearts" },
};

// [start month, start day, end month, end day] — inclusive, rolls over the
// new year where needed (christmas spans Dec into Jan).
const WINDOWS = {
  christmas: [[12, 15], [1, 5]],
  newyear: [[12, 31], [1, 1]],
  halloween: [[10, 24], [10, 31]],
  valentines: [[2, 10], [2, 14]],
};

function inWindow(date, [[sm, sd], [em, ed]]) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const value = m * 100 + d;
  if (sm <= em) return value >= sm * 100 + sd && value <= em * 100 + ed;
  // window crosses the year boundary (e.g. Dec 15 to Jan 5)
  return value >= sm * 100 + sd || value <= em * 100 + ed;
}

/**
 * The festival active on the given date, or null. `override` comes straight
 * from site.js: "auto" (default) follows the calendar, a festival id forces
 * it year-round (handy for previews), "off" disables everything.
 */
export function activeFestival(date = new Date(), override = "auto") {
  if (override === "off") return null;
  if (override && override !== "auto" && FESTIVALS[override]) {
    return { id: override, ...FESTIVALS[override] };
  }
  for (const [id, festival] of Object.entries(FESTIVALS)) {
    if (inWindow(date, WINDOWS[id])) return { id, ...festival };
  }
  return null;
}
