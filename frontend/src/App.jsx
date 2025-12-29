import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [health, setHealth] = useState(null)

  useEffect(() => {
    fetchHealth()
    fetchTasks()
  }, [])

  const fetchHealth = async () => {
    try {
      const response = await axios.get('/api/health')
      setHealth(response.data)
    } catch (err) {
      console.error('Health check failed:', err)
    }
  }

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/tasks/')
      setTasks(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch tasks. Make sure the backend is running.')
      console.error('Error fetching tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  const createTask = async (e) => {
    e.preventDefault()
    if (!newTask.trim()) return

    try {
      const response = await axios.post('/api/tasks/', {
        title: newTask,
        description: '',
        priority: 'medium',
        user_id: 1 // Default user for demo
      })
      setTasks([...tasks, response.data])
      setNewTask('')
    } catch (err) {
      console.error('Error creating task:', err)
      alert('Failed to create task')
    }
  }

  const toggleTask = async (task) => {
    try {
      const response = await axios.patch(`/api/tasks/${task.id}`, {
        completed: !task.completed
      })
      setTasks(tasks.map(t => t.id === task.id ? response.data : t))
    } catch (err) {
      console.error('Error updating task:', err)
    }
  }

  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`/api/tasks/${taskId}`)
      setTasks(tasks.filter(t => t.id !== taskId))
    } catch (err) {
      console.error('Error deleting task:', err)
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Task Manager</h1>
        
        {health && (
          <div className="health-status">
            <span className={`status-badge ${health.status}`}>
              {health.status.toUpperCase()}
            </span>
            <small>
              DB: {health.database} | Redis: {health.redis}
            </small>
          </div>
        )}
      </header>

      <main className="container">
        <form onSubmit={createTask} className="task-form">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
            className="task-input"
          />
          <button type="submit" className="btn-primary">Add Task</button>
        </form>

        {loading && <p>Loading tasks...</p>}
        {error && <p className="error">{error}</p>}

        <div className="tasks-list">
          {tasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />
              <span className="task-title">{task.title}</span>
              <span className={`priority-badge ${task.priority}`}>
                {task.priority}
              </span>
              <button onClick={() => deleteTask(task.id)} className="btn-delete">
                Delete
              </button>
            </div>
          ))}
        </div>

        {tasks.length === 0 && !loading && (
          <p className="empty-state">No tasks yet. Add one to get started!</p>
        )}
      </main>
    </div>
  )
}

export default App
