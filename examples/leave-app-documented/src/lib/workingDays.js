// Friday is the weekly holiday at the client's factories.
const WEEKLY_HOLIDAY = 5;

function countWorkingDays(start, end, holidays = []) {
  const off = new Set(holidays.map((d) => d.toISOString().slice(0, 10)));
  let count = 0;
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    if (d.getUTCDay() === WEEKLY_HOLIDAY) continue;
    if (off.has(d.toISOString().slice(0, 10))) continue;
    count += 1;
  }
  return count;
}

module.exports = { countWorkingDays };
