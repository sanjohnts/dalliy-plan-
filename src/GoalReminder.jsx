import { useState } from 'react'
import { askPermission, schedule } from './reminder.js'

function GoalReminder({ reminder, setReminder }) {
  const [problem, setProblem] = useState('')

  async function toggle() {
    setProblem('')
    if (reminder.on) {
      setReminder({ ...reminder, on: false })
      return
    }
    const reason = await askPermission()
    if (reason) setProblem(reason)
    else setReminder(schedule(reminder.time))
  }

  return (
    <div className="reminder">
      <label>
        <input type="checkbox" checked={reminder.on} onChange={toggle} />
        Remind me every day
      </label>
      {reminder.on && (
        <input
          type="time"
          aria-label="Reminder time"
          value={reminder.time}
          onChange={(e) =>
            e.target.value && setReminder(schedule(e.target.value))
          }
        />
      )}
      <p className="error" role="alert">
        {problem}
      </p>
    </div>
  )
}

export default GoalReminder
