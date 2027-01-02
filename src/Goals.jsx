import { useState } from 'react'
import GoalReminder from './GoalReminder.jsx'
import { Icon } from './Icons.jsx'

const categories = ['Fitness', 'Nutrition', 'Work', 'Personal']

function Goals({ goals, setGoals, reminder, setReminder }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState('')
  const [category, setCategory] = useState(categories[0])

  function addGoal(event) {
    event.preventDefault()
    if (!text.trim()) return
    const goal = { id: crypto.randomUUID(), text: text.trim(), category }
    setGoals((all) => [...all, goal])
    setText('')
  }

  function toggleGoal(id) {
    setGoals((all) =>
      all.map((goal) =>
        goal.id === id ? { ...goal, achieved: !goal.achieved } : goal,
      ),
    )
  }

  const achievedCount = goals.filter((goal) => goal.achieved).length

  return (
    <section>
      <h2>
        My <b>Goals</b>
      </h2>
      {goals.length > 0 && (
        <p role="status">
          {achievedCount} of {goals.length} achieved
        </p>
      )}
      {goals.length === 0 && !editing && (
        <p className="empty">No goals yet. What are you working towards?</p>
      )}
      {categories.map((name) => {
        const group = goals.filter((goal) => goal.category === name)
        if (group.length === 0) return null
        return (
          <div key={name}>
            <h3>{name}</h3>
            <ul>
              {group.map((goal) => (
                <li key={goal.id} className={goal.achieved ? 'done' : undefined}>
                  <label>
                    <input
                      type="checkbox"
                      checked={Boolean(goal.achieved)}
                      onChange={() => toggleGoal(goal.id)}
                    />
                    <span className="goal-icon">
                      <Icon name={name} />
                    </span>
                    <span className="text">{goal.text}</span>
                  </label>
                  {editing && (
                    <button
                      type="button"
                      className="trash solid"
                      aria-label={`Delete ${goal.text}`}
                      onClick={() =>
                        setGoals((all) => all.filter((g) => g.id !== goal.id))
                      }
                    >
                      <Icon name="trash" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      {editing && (
        <form className="add-form" onSubmit={addGoal}>
          <input
            className="wide"
            aria-label="New goal"
            placeholder="Add a goal"
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <button type="submit" className="pill dark">
            Add
          </button>
        </form>
      )}
      <button
        type="button"
        className="pill outline center"
        onClick={() => setEditing(!editing)}
      >
        {editing ? 'Done' : 'Update Goals'}
      </button>
      {goals.length > 0 && (
        <GoalReminder reminder={reminder} setReminder={setReminder} />
      )}
    </section>
  )
}

export default Goals
