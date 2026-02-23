import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
  }, [dark])

  const [todos, setTodos] = useState([
    { id: 1, text: 'Build a todo app', completed: true },
    { id: 2, text: 'Learn React', completed: false },
  ])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all') // all | active | completed

  const addTodo = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed))
  }

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <button className="theme-toggle" onClick={() => setDark(d => !d)}>
        {dark ? '☀ Light' : '☾ Dark'}
      </button>
      <h1>todos</h1>

      <div className="card">
        <div className="input-row">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
          />
          <button className="add-btn" onClick={addTodo}>Add</button>
        </div>

        {filteredTodos.length > 0 && (
          <ul className="todo-list">
            {filteredTodos.map(todo => (
              <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
                <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>✕</button>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <div className="footer">
            <span>{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
            <div className="filters">
              {['all', 'active', 'completed'].map(f => (
                <button
                  key={f}
                  className={filter === f ? 'active' : ''}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button
              className="clear-btn"
              onClick={clearCompleted}
              disabled={!todos.some(t => t.completed)}
            >
              Clear completed
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
