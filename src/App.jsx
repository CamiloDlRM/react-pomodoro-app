import { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, CheckCircle, Circle, Trash2, Plus, Moon, Sun, BarChart3 } from 'lucide-react'

const WORK_TIME = 25 * 60 // 25 minutos
const SHORT_BREAK = 5 * 60 // 5 minutos
const LONG_BREAK = 15 * 60 // 15 minutos

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })

  const [newTask, setNewTask] = useState('')

  const [timerMode, setTimerMode] = useState('work') // 'work', 'shortBreak', 'longBreak'
  const [timeLeft, setTimeLeft] = useState(WORK_TIME)
  const [isRunning, setIsRunning] = useState(false)
  const [pomodorosCompleted, setPomodorosCompleted] = useState(() => {
    const saved = localStorage.getItem('pomodorosCompleted')
    return saved ? JSON.parse(saved) : 0
  })

  const intervalRef = useRef(null)

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Save pomodoros to localStorage
  useEffect(() => {
    localStorage.setItem('pomodorosCompleted', JSON.stringify(pomodorosCompleted))
  }, [pomodorosCompleted])

  // Timer logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      handleTimerComplete()
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, timeLeft])

  const handleTimerComplete = () => {
    setIsRunning(false)

    // Play notification sound (you can add an audio element)
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Pomodoro Complete!', {
        body: timerMode === 'work' ? 'Time for a break!' : 'Time to work!',
      })
    }

    if (timerMode === 'work') {
      setPomodorosCompleted(prev => prev + 1)
      // Cada 4 pomodoros, long break
      const nextBreak = (pomodorosCompleted + 1) % 4 === 0 ? 'longBreak' : 'shortBreak'
      setTimerMode(nextBreak)
      setTimeLeft(nextBreak === 'longBreak' ? LONG_BREAK : SHORT_BREAK)
    } else {
      setTimerMode('work')
      setTimeLeft(WORK_TIME)
    }
  }

  const toggleTimer = () => {
    setIsRunning(!isRunning)

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimerMode('work')
    setTimeLeft(WORK_TIME)
  }

  const switchMode = (mode) => {
    setIsRunning(false)
    setTimerMode(mode)
    if (mode === 'work') setTimeLeft(WORK_TIME)
    else if (mode === 'shortBreak') setTimeLeft(SHORT_BREAK)
    else setTimeLeft(LONG_BREAK)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const addTask = (e) => {
    e.preventDefault()
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }])
      setNewTask('')
    }
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const completedTasks = tasks.filter(t => t.completed).length

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Pomodoro Productivity
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
          >
            {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Timer Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => switchMode('work')}
                className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                  timerMode === 'work'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Work
              </button>
              <button
                onClick={() => switchMode('shortBreak')}
                className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                  timerMode === 'shortBreak'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Break
              </button>
              <button
                onClick={() => switchMode('longBreak')}
                className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                  timerMode === 'longBreak'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                Long Break
              </button>
            </div>

            <div className="text-center">
              <div className="text-8xl font-bold mb-8 tabular-nums">
                {formatTime(timeLeft)}
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={toggleTimer}
                  className={`p-4 rounded-full ${
                    timerMode === 'work'
                      ? 'bg-purple-600 hover:bg-purple-700'
                      : timerMode === 'shortBreak'
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                  } text-white transition-colors shadow-lg`}
                >
                  {isRunning ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
                </button>
                <button
                  onClick={resetTimer}
                  className="p-4 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors shadow-lg"
                >
                  <RotateCcw className="w-8 h-8" />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-medium">
                <BarChart3 className="w-5 h-5" />
                <span>Pomodoros Today: {pomodorosCompleted}</span>
              </div>
            </div>
          </div>

          {/* Tasks Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-4">Tasks</h2>

            <form onSubmit={addTask} className="flex gap-2 mb-4">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a new task..."
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
              <button
                type="submit"
                className="p-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <Plus className="w-6 h-6" />
              </button>
            </form>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {tasks.length === 0 ? (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                  No tasks yet. Add one to get started!
                </p>
              ) : (
                tasks.map(task => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg group hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="flex-shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400" />
                      )}
                    </button>
                    <span
                      className={`flex-1 ${
                        task.completed
                          ? 'line-through text-gray-500 dark:text-gray-400'
                          : 'text-gray-900 dark:text-gray-100'
                      }`}
                    >
                      {task.text}
                    </span>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {tasks.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {completedTasks} of {tasks.length} tasks completed
                </p>
                <div className="mt-2 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(completedTasks / tasks.length) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Built with React + Vite + Tailwind CSS</p>
          <p className="mt-1">Stay focused, stay productive! 🚀</p>
        </div>
      </div>
    </div>
  )
}

export default App
