import { useRef, useState } from 'react'
import Goals from './Goals.jsx'
import { Face, Icon } from './Icons.jsx'
import InstallApp from './InstallApp.jsx'
import Welcome from './Welcome.jsx'
import { useGoogleAccount } from './auth.js'
import { quoteFor } from './quotes.js'
import { defaultReminder, useGoalReminder } from './reminder.js'
import {
  addDays,
  countPlannedDays,
  dateKey,
  parseDay,
  tasksForDay,
  weekOf,
} from './tasks.js'
import { useStored } from './useStored.js'
import './App.css'

const moods = { good: 'Good', okay: 'Okay', bad: 'Bad' }

function format(day, options) {
  return parseDay(day).toLocaleDateString('en-GB', options)
}

const noGoals = []

const longDate = { day: 'numeric', month: 'long', year: 'numeric' }

function App() {
  const today = dateKey(new Date())
  const [tasks, setTasks] = useStored('daily-plan-tasks', [])
  const [goals, setGoals] = useStored('daily-plan-goals', [])
  const [reminder, setReminder] = useStored(
    'daily-plan-reminder',
    defaultReminder,
  )
  const [dayMoods, setDayMoods] = useStored('daily-plan-moods', {})
  const [name, setName] = useStored('daily-plan-name', '')
  const [liked, setLiked] = useStored('daily-plan-liked-quotes', [])
  const [welcomedOn, setWelcomedOn] = useStored('daily-plan-welcomed', '')

  const account = useGoogleAccount()
  useGoalReminder(account.user ? goals : noGoals, reminder, setReminder)
  const [day, setDay] = useState(today)
  const [adding, setAdding] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [copied, setCopied] = useState(false)
  const [text, setText] = useState('')
  const [time, setTime] = useState('')
  const [daily, setDaily] = useState(false)
  const taskInput = useRef(null)
  const datePicker = useRef(null)

  if (!account.ready) return <main className="screen" aria-busy="true" />

  if (!account.user) {
    return (
      <Welcome
        number={parseDay(today).getDate()}
        error={account.error}
        onSignIn={async () => {
          if (await account.signIn()) {
            setShowSettings(false)
            setWelcomedOn(today)
          }
        }}
      />
    )
  }

  if (welcomedOn !== today) {
    return (
      <Welcome
        number={countPlannedDays(tasks, today)}
        onContinue={() => setWelcomedOn(today)}
      />
    )
  }

  const googleName = account.user.displayName?.split(' ')[0]
  const week = weekOf(day)
  const list = tasksForDay(tasks, day)
  const doneCount = list.filter((task) => task.doneOn.includes(day)).length
  const quote = quoteFor(parseDay(today))
  const isLiked = liked.includes(quote.text)

  function planToday() {
    setDay(today)
    setAdding(true)
    taskInput.current?.focus()
  }

  async function shareQuote() {
    const message = `“${quote.text}” — ${quote.author}`
    try {
      if (navigator.share) {
        await navigator.share({ text: message })
      } else {
        await navigator.clipboard.writeText(message)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // The share sheet was closed, or the browser refused access.
    }
  }

  function addTask(event) {
    event.preventDefault()
    if (!text.trim()) return
    const task = {
      id: crypto.randomUUID(),
      text: text.trim(),
      time,
      date: day,
      daily,
      doneOn: [],
    }
    setTasks((all) => [...all, task])
    setText('')
    setTime('')
    setDaily(false)
  }

  function toggleTask(id) {
    setTasks((all) =>
      all.map((task) => {
        if (task.id !== id) return task
        const doneOn = task.doneOn.includes(day)
          ? task.doneOn.filter((d) => d !== day)
          : [...task.doneOn, day]
        return { ...task, doneOn }
      }),
    )
  }

  function deleteTask(task) {
    if (
      task.daily &&
      !window.confirm(`Delete "${task.text}" from every day?`)
    ) {
      return
    }
    setTasks((all) => all.filter((t) => t.id !== task.id))
  }

  return (
    <main className="screen">
      <header>
        <div className="top">
          <span>
            {format(today, { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
          <button
            type="button"
            className="icon-button"
            aria-label="Settings"
            aria-expanded={showSettings}
            onClick={() => setShowSettings(!showSettings)}
          >
            <Icon name="gear" />
          </button>
        </div>
        <h1>
          Hey, <b>{name.trim() || googleName || 'there'}!</b>
        </h1>
        {showSettings && (
          <form
            className="name-form"
            onSubmit={(e) => {
              e.preventDefault()
              setShowSettings(false)
            }}
          >
            <input
              aria-label="Your name"
              placeholder="Your name"
              maxLength="24"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button type="submit" className="pill outline">
              Done
            </button>
          </form>
        )}
        {showSettings && (
          <div className="account">
            <span>
              Signed in as <b>{account.user.email}</b>
            </span>
            <button
              type="button"
              className="pill outline"
              onClick={account.signOut}
            >
              Sign out
            </button>
            <p className="error" role="alert">
              {account.error}
            </p>
          </div>
        )}
        <div className="quote-top">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <button type="button" className="pill dark" onClick={planToday}>
            Plan today
          </button>
        </div>
        <p>{quote.text}</p>
        <div className="quote-bottom">
          <b>~ {quote.author}</b>
          <span role="status">{copied && 'Copied'}</span>
          <button
            type="button"
            className="icon-button"
            aria-label="Like this quote"
            aria-pressed={isLiked}
            onClick={() =>
              setLiked(
                isLiked
                  ? liked.filter((q) => q !== quote.text)
                  : [...liked, quote.text],
              )
            }
          >
            <Icon name="heart" filled={isLiked} />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Share this quote"
            onClick={shareQuote}
          >
            <Icon name="share" />
          </button>
        </div>
      </header>

      <div className="content">
        <section>
          <h2>
            My <b>Week</b>
          </h2>
          <div className="range">
            <button
              type="button"
              className="icon-button"
              aria-label="Choose a date"
              onClick={() => datePicker.current.showPicker()}
            >
              <Icon name="calendar" />
            </button>
            <input
              ref={datePicker}
              className="date-picker"
              type="date"
              tabIndex="-1"
              aria-hidden="true"
              value={day}
              onChange={(e) => e.target.value && setDay(e.target.value)}
            />
            <span className="dates">
              <span>
                from: <b>{format(week[0], longDate)}</b>
              </span>{' '}
              <span>
                to: <b>{format(week[6], longDate)}</b>
              </span>
            </span>
            <button
              type="button"
              className="icon-button"
              aria-label="Previous week"
              onClick={() => setDay(addDays(day, -7))}
            >
              <Icon name="left" />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Next week"
              onClick={() => setDay(addDays(day, 7))}
            >
              <Icon name="right" />
            </button>
          </div>
          <div className="week">
            {week.map((d) => (
              <button
                key={d}
                type="button"
                className={dayMoods[d] ? 'day rated' : 'day'}
                aria-pressed={d === day}
                aria-current={d === today ? 'date' : undefined}
                aria-label={
                  format(d, { weekday: 'long', day: 'numeric', month: 'long' }) +
                  (dayMoods[d] ? `, ${moods[dayMoods[d]]} day` : '')
                }
                onClick={() => setDay(d)}
              >
                {dayMoods[d] ? (
                  <Face mood={dayMoods[d]} />
                ) : (
                  <span className="dot" />
                )}
                <b>{parseDay(d).getDate()}</b>
                <small>{format(d, { weekday: 'short' })}</small>
              </button>
            ))}
          </div>
          {day <= today && (
            <div className="mood" role="group" aria-label="How was this day?">
              <span>
                {day === today ? 'How is today going?' : 'How was this day?'}
              </span>
              {Object.keys(moods).map((mood) => (
                <button
                  key={mood}
                  type="button"
                  aria-label={moods[mood]}
                  aria-pressed={dayMoods[day] === mood}
                  onClick={() =>
                    setDayMoods({
                      ...dayMoods,
                      [day]: dayMoods[day] === mood ? undefined : mood,
                    })
                  }
                >
                  <Face mood={mood} />
                </button>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2>
            My <b>Day</b>
          </h2>
          <div className="day-summary">
            <h3>{format(day, { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
            {list.length > 0 && (
              <span role="status">
                {doneCount} of {list.length} done
              </span>
            )}
          </div>
          {list.length === 0 && !adding && (
            <p className="empty">Nothing planned for this day yet.</p>
          )}
          <ul>
            {list.map((task) => {
              const done = task.doneOn.includes(day)
              return (
                <li key={task.id} className={done ? 'done' : undefined}>
                  <label>
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span className="text">{task.text}</span>
                  </label>
                  {task.daily && <small>Every day</small>}
                  {task.time && <time>{task.time}</time>}
                  <button
                    type="button"
                    className="trash"
                    aria-label={`Delete ${task.text}`}
                    onClick={() => deleteTask(task)}
                  >
                    <Icon name="trash" />
                  </button>
                </li>
              )
            })}
          </ul>
          {adding && (
            <form className="add-form" onSubmit={addTask}>
              <input
                ref={taskInput}
                className="wide"
                aria-label="New task"
                placeholder="What do you need to do?"
                autoFocus
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <input
                type="time"
                aria-label="Time (optional)"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
              <label>
                <input
                  type="checkbox"
                  checked={daily}
                  onChange={(e) => setDaily(e.target.checked)}
                />
                Every day
              </label>
              <button type="submit" className="pill dark">
                Add
              </button>
            </form>
          )}
          <button
            type="button"
            className="pill outline center"
            onClick={() => setAdding(!adding)}
          >
            {adding ? 'Done' : 'Add Task'}
          </button>
        </section>

        <Goals
          goals={goals}
          setGoals={setGoals}
          reminder={reminder}
          setReminder={setReminder}
        />
        <InstallApp />
      </div>
    </main>
  )
}

export default App
