/**
 * One date style across the prototype ("now" is Sep 29, 2026, 9:12 AM):
 * - Threads (a message's `time`): "Just now", "Today, 8:40 AM", "Yesterday, 6:02 PM", "Sep 27, 4:05 PM".
 * - Lists (inbox rows, application rows, previews): "Just now", "8:40 AM", "Yesterday", "Sep 27".
 * - Absolute dates elsewhere (posted, start, approved): "Sep 25, 2026" — the year is always shown.
 */

/** The list form of a thread time: "Today, 8:40 AM" → "8:40 AM", "Yesterday, 6:02 PM" → "Yesterday", "Sep 27, 4:05 PM" → "Sep 27". */
export function listTime(time: string) {
  const today = time.match(/^Today, (.+)$/)
  if (today) return today[1]
  if (/^Yesterday/.test(time)) return "Yesterday"
  const dated = time.match(/^([A-Z][a-z]{2} \d{1,2}), \d/)
  return dated ? dated[1] : time
}

/** "2026-09-25 17:03:28" or "2026-09-25" → "Sep 25, 2026". */
export function longDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number)
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]
  return month ? `${month} ${d}, ${y}` : iso
}
