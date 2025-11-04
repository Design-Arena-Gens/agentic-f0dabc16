'use client'

import { useState, useEffect } from 'react'

type Tab = 'home' | 'tasks' | 'notes' | 'settings'

interface Task {
  id: number
  text: string
  completed: boolean
  time: string
}

interface Note {
  id: number
  title: string
  content: string
  time: string
}

interface Settings {
  notifications: boolean
  darkMode: boolean
  vibration: boolean
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [tasks, setTasks] = useState<Task[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [taskInput, setTaskInput] = useState('')
  const [noteTitle, setNoteTitle] = useState('')
  const [noteContent, setNoteContent] = useState('')
  const [settings, setSettings] = useState<Settings>({
    notifications: true,
    darkMode: true,
    vibration: true
  })

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')
    const savedNotes = localStorage.getItem('notes')
    const savedSettings = localStorage.getItem('settings')

    if (savedTasks) setTasks(JSON.parse(savedTasks))
    if (savedNotes) setNotes(JSON.parse(savedNotes))
    if (savedSettings) setSettings(JSON.parse(savedSettings))
  }, [])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings))
  }, [settings])

  const addTask = () => {
    if (taskInput.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: taskInput,
        completed: false,
        time: new Date().toLocaleString()
      }
      setTasks([newTask, ...tasks])
      setTaskInput('')
      if (settings.vibration && navigator.vibrate) {
        navigator.vibrate(50)
      }
    }
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
    if (settings.vibration && navigator.vibrate) {
      navigator.vibrate(30)
    }
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id))
    if (settings.vibration && navigator.vibrate) {
      navigator.vibrate([50, 100, 50])
    }
  }

  const addNote = () => {
    if (noteTitle.trim() && noteContent.trim()) {
      const newNote: Note = {
        id: Date.now(),
        title: noteTitle,
        content: noteContent,
        time: new Date().toLocaleString()
      }
      setNotes([newNote, ...notes])
      setNoteTitle('')
      setNoteContent('')
      if (settings.vibration && navigator.vibrate) {
        navigator.vibrate(50)
      }
    }
  }

  const deleteNote = (id: number) => {
    setNotes(notes.filter(note => note.id !== id))
    if (settings.vibration && navigator.vibrate) {
      navigator.vibrate([50, 100, 50])
    }
  }

  const toggleSetting = (key: keyof Settings) => {
    setSettings({ ...settings, [key]: !settings[key] })
    if (settings.vibration && navigator.vibrate) {
      navigator.vibrate(30)
    }
  }

  const completedTasks = tasks.filter(t => t.completed).length
  const totalTasks = tasks.length
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  return (
    <div className="container">
      <header className="header">
        <h1>📱 Mobile App</h1>
      </header>

      <main className="main">
        {activeTab === 'home' && (
          <>
            <div className="grid">
              <div className="card" onClick={() => setActiveTab('tasks')}>
                <div className="card-icon">✅</div>
                <div className="card-title">Tasks</div>
                <div className="card-subtitle">{totalTasks} items</div>
              </div>
              <div className="card" onClick={() => setActiveTab('notes')}>
                <div className="card-icon">📝</div>
                <div className="card-title">Notes</div>
                <div className="card-subtitle">{notes.length} notes</div>
              </div>
              <div className="card" onClick={() => setActiveTab('settings')}>
                <div className="card-icon">⚙️</div>
                <div className="card-title">Settings</div>
                <div className="card-subtitle">Configure</div>
              </div>
              <div className="card" onClick={() => {
                if (settings.vibration && navigator.vibrate) {
                  navigator.vibrate([100, 50, 100, 50, 100])
                }
                alert('👋 Hello from Mobile App!')
              }}>
                <div className="card-icon">🎉</div>
                <div className="card-title">Test</div>
                <div className="card-subtitle">Try features</div>
              </div>
            </div>

            <div className="section">
              <div className="section-title">📊 Statistics</div>
              <div className="grid">
                <div className="stat">
                  <div className="stat-value">{totalTasks}</div>
                  <div className="stat-label">Total Tasks</div>
                </div>
                <div className="stat">
                  <div className="stat-value">{completedTasks}</div>
                  <div className="stat-label">Completed</div>
                </div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Completion Rate</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6366f1' }}>{completionRate}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${completionRate}%` }}></div>
                </div>
              </div>
            </div>

            <div className="section">
              <div className="section-title">ℹ️ About</div>
              <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                This is a fully functional mobile web app optimized for Android browsers.
                Features include task management, note-taking, local storage, vibration feedback,
                touch-optimized UI, and responsive design.
              </p>
            </div>
          </>
        )}

        {activeTab === 'tasks' && (
          <>
            <div className="section">
              <div className="section-title">➕ Add Task</div>
              <div className="input-group">
                <input
                  type="text"
                  className="input"
                  placeholder="Enter task..."
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                />
              </div>
              <button className="button" onClick={addTask}>
                Add Task
              </button>
            </div>

            <div className="section">
              <div className="section-title">
                📋 Tasks {totalTasks > 0 && <span className="badge">{totalTasks}</span>}
              </div>
              {tasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <p>No tasks yet. Add one above!</p>
                </div>
              ) : (
                <ul className="list">
                  {tasks.map(task => (
                    <li key={task.id} className="list-item">
                      <div style={{ flex: 1 }}>
                        <div
                          onClick={() => toggleTask(task.id)}
                          style={{
                            textDecoration: task.completed ? 'line-through' : 'none',
                            opacity: task.completed ? 0.6 : 1,
                            cursor: 'pointer'
                          }}
                        >
                          <span style={{ marginRight: '0.5rem' }}>
                            {task.completed ? '✓' : '○'}
                          </span>
                          {task.text}
                        </div>
                        <div className="list-item-time">{task.time}</div>
                      </div>
                      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        {activeTab === 'notes' && (
          <>
            <div className="section">
              <div className="section-title">➕ Add Note</div>
              <div className="input-group">
                <input
                  type="text"
                  className="input"
                  placeholder="Note title..."
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                />
              </div>
              <div className="input-group">
                <textarea
                  className="input"
                  placeholder="Note content..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  rows={4}
                  style={{ resize: 'vertical', fontFamily: 'inherit' }}
                />
              </div>
              <button className="button" onClick={addNote}>
                Add Note
              </button>
            </div>

            <div className="section">
              <div className="section-title">
                📝 Notes {notes.length > 0 && <span className="badge">{notes.length}</span>}
              </div>
              {notes.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <p>No notes yet. Create one above!</p>
                </div>
              ) : (
                <ul className="list">
                  {notes.map(note => (
                    <li key={note.id} className="list-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                      <div style={{ marginBottom: '0.75rem' }}>
                        <div style={{ fontWeight: '600', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                          {note.title}
                        </div>
                        <div style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.5' }}>
                          {note.content}
                        </div>
                        <div className="list-item-time" style={{ marginTop: '0.5rem' }}>
                          {note.time}
                        </div>
                      </div>
                      <button className="delete-btn" onClick={() => deleteNote(note.id)}>
                        Delete Note
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        {activeTab === 'settings' && (
          <div className="section">
            <div className="section-title">⚙️ Settings</div>

            <div className="toggle-switch">
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>🔔 Notifications</div>
                <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Enable push notifications</div>
              </div>
              <div
                className={`switch ${settings.notifications ? 'active' : ''}`}
                onClick={() => toggleSetting('notifications')}
              >
                <div className="switch-handle"></div>
              </div>
            </div>

            <div className="toggle-switch">
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>🌙 Dark Mode</div>
                <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Use dark theme</div>
              </div>
              <div
                className={`switch ${settings.darkMode ? 'active' : ''}`}
                onClick={() => toggleSetting('darkMode')}
              >
                <div className="switch-handle"></div>
              </div>
            </div>

            <div className="toggle-switch">
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>📳 Vibration</div>
                <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Haptic feedback</div>
              </div>
              <div
                className={`switch ${settings.vibration ? 'active' : ''}`}
                onClick={() => toggleSetting('vibration')}
              >
                <div className="switch-handle"></div>
              </div>
            </div>

            <button
              className="button button-secondary"
              onClick={() => {
                if (confirm('Clear all data?')) {
                  setTasks([])
                  setNotes([])
                  localStorage.clear()
                  if (settings.vibration && navigator.vibrate) {
                    navigator.vibrate([100, 50, 100])
                  }
                  alert('All data cleared!')
                }
              }}
              style={{ marginTop: '1rem' }}
            >
              🗑️ Clear All Data
            </button>

            <div style={{ marginTop: '2rem', padding: '1rem', background: '#0f172a', borderRadius: '0.5rem', border: '1px solid #334155' }}>
              <div style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: '1.6' }}>
                <strong style={{ color: '#e2e8f0' }}>Device Info:</strong><br />
                Screen: {window.innerWidth} × {window.innerHeight}<br />
                Platform: {navigator.platform}<br />
                Online: {navigator.onLine ? '✅' : '❌'}<br />
                Touch: {('ontouchstart' in window) ? '✅' : '❌'}
              </div>
            </div>
          </div>
        )}
      </main>

      <nav className="bottom-nav">
        <div
          className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('home')
            if (settings.vibration && navigator.vibrate) navigator.vibrate(30)
          }}
        >
          <div className="nav-icon">🏠</div>
          <div className="nav-label">Home</div>
        </div>
        <div
          className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('tasks')
            if (settings.vibration && navigator.vibrate) navigator.vibrate(30)
          }}
        >
          <div className="nav-icon">✅</div>
          <div className="nav-label">Tasks</div>
        </div>
        <div
          className={`nav-item ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('notes')
            if (settings.vibration && navigator.vibrate) navigator.vibrate(30)
          }}
        >
          <div className="nav-icon">📝</div>
          <div className="nav-label">Notes</div>
        </div>
        <div
          className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('settings')
            if (settings.vibration && navigator.vibrate) navigator.vibrate(30)
          }}
        >
          <div className="nav-icon">⚙️</div>
          <div className="nav-label">Settings</div>
        </div>
      </nav>
    </div>
  )
}
