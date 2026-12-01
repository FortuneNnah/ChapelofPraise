/* ------------------------------------------------------------
   FIRST-TIMER PHOTO RULES
   One place that decides when a photo expires. The website and
   the daily clean-up script (scripts/prune-first-timers.mjs) both
   import this file, so they can never disagree.

   RULE: a photo is shown for one calendar month after its
   `addedAt` date, then it is gone.
   (This file is .mjs so Node can run it as well as your app.)
   ------------------------------------------------------------ */

// "2026-11-02" -> 2026-12-02. If the next month is shorter (31 Jan),
// it uses that month's last day (28 Feb) instead of spilling over.
export function addOneMonth(isoDate) {
  const start = new Date(isoDate);
  const day = start.getUTCDate();

  const result = new Date(start);
  result.setUTCDate(1);
  result.setUTCMonth(result.getUTCMonth() + 1);

  const lastDayOfMonth = new Date(
    Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)
  ).getUTCDate();
  result.setUTCDate(Math.min(day, lastDayOfMonth));

  return result;
}

// The moment a photo is taken down
export const getExpiry = (photo) => addOneMonth(photo.addedAt);

export const isExpired = (photo, now = Date.now()) =>
  getExpiry(photo).getTime() <= now;

// Photos that are still live, newest first
export function getActivePhotos(photos, now = Date.now()) {
  return photos
    .filter((photo) => !isExpired(photo, now))
    .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
}

// The next photo to be taken down (null if there are none)
export function getNextExpiry(photos) {
  if (!photos.length) return null;
  return photos
    .map(getExpiry)
    .reduce((soonest, date) => (date < soonest ? date : soonest));
}

// "Leaves today" / "Leaves in 5 days"
export function formatTimeLeft(photo, now = Date.now()) {
  const msLeft = getExpiry(photo).getTime() - now;
  const days = Math.ceil(msLeft / 86400000);
  if (days <= 1) return "Leaves today";
  return `Leaves in ${days} days`;
}