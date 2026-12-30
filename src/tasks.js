// Local calendar date as YYYY-MM-DD (toISOString would give the UTC date).
export function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function parseDay(key) {
  return new Date(`${key}T00:00`)
}

export function addDays(key, amount) {
  const date = parseDay(key)
  date.setDate(date.getDate() + amount)
  return dateKey(date)
}

// The seven days, Monday to Sunday, of the week containing `key`.
export function weekOf(key) {
  const monday = addDays(key, -((parseDay(key).getDay() + 6) % 7))
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i))
}

// Daily tasks appear from the day they were added onward.
// Timed tasks come first, in time order.
export function tasksForDay(tasks, day) {
  return tasks
    .filter((task) => (task.daily ? task.date <= day : task.date === day))
    .sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'))
}

// Days with a task of their own, plus each day up to today that a
// repeating task covers.
export function countPlannedDays(tasks, today) {
  const days = new Set(tasks.map((task) => task.date))
  const firstDaily = tasks
    .filter((task) => task.daily)
    .map((task) => task.date)
    .sort()[0]
  if (firstDaily) {
    for (let day = firstDaily; day <= today; day = addDays(day, 1)) {
      days.add(day)
    }
  }
  return days.size
}
