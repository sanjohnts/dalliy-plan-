import { useEffect } from 'react'
import { dateKey } from './tasks.js'

const CHECK_EVERY_MS = 15_000

export const defaultReminder = { on: false, time: '09:00', lastShown: '' }

function isPast(time, now) {
  const [hours, minutes] = time.split(':').map(Number)
  return now.getHours() * 60 + now.getMinutes() >= hours * 60 + minutes
}

// If the chosen time has already gone by, the first reminder is tomorrow's.
export function schedule(time) {
  const now = new Date()
  return { on: true, time, lastShown: isPast(time, now) ? dateKey(now) : '' }
}

// Resolves to an explanation if notifications can't be used, or ''.
export async function askPermission() {
  if (!('Notification' in window)) {
    return 'This browser can’t show notifications here. On iPhone, add the app to your Home Screen first.'
  }
  const permission = await Notification.requestPermission()
  return permission === 'granted'
    ? ''
    : 'Notifications are blocked. Allow them for this app in your browser or phone settings.'
}

async function notify(goals) {
  const names = goals.slice(0, 3).map((goal) => goal.text)
  if (goals.length > 3) names.push(`and ${goals.length - 3} more`)
  const title = 'Your goals for today'
  const options = {
    body: names.join('\n'),
    icon: 'icon-192.png',
    tag: 'goals', // Two open tabs show one notification, not two.
  }
  // Phones only allow notifications through the service worker.
  const worker = await navigator.serviceWorker?.getRegistration()
  if (worker?.active) await worker.showNotification(title, options)
  else new Notification(title, options)
}

// Shows the reminder once a day while the app is running. If the app was
// closed at the chosen time, it shows when the app is next opened that day.
export function useGoalReminder(goals, reminder, setReminder) {
  useEffect(() => {
    const remaining = goals.filter((goal) => !goal.achieved)
    if (!reminder.on || remaining.length === 0) return

    function check() {
      const now = new Date()
      const today = dateKey(now)
      if (
        reminder.lastShown === today ||
        !isPast(reminder.time, now) ||
        !('Notification' in window) ||
        Notification.permission !== 'granted'
      ) {
        return
      }
      setReminder({ ...reminder, lastShown: today })
      notify(remaining).catch((error) =>
        console.error('Could not show the goals reminder', error),
      )
    }

    const firstCheck = setTimeout(check, 1000)
    const timer = setInterval(check, CHECK_EVERY_MS)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearTimeout(firstCheck)
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [goals, reminder, setReminder])
}
