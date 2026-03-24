import { useState, useEffect } from 'react';
import './index.css';

// Simple SVGs to keep dependencies zero while providing great UI
const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18"></path>
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

function App() {
  // 1. Core state for tasks, loading initially from localStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('todo-app-data');
      if (savedTasks) {
        return JSON.parse(savedTasks);
      }
    } catch (error) {
      console.error('Error loading tasks from localStorage', error);
    }
    // Default task to showcase UI
    return [
      { id: Date.now().toString(), text: 'Welcome to your new Todo App 🎉', completed: false }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // 2. Effect to persist data to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('todo-app-data', JSON.stringify(tasks));
  }, [tasks]);

  // 3. Handlers
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmedInput = inputValue.trim();
    if (!trimmedInput) return;

    const newTask = {
      id: Date.now().toString(),
      text: trimmedInput,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputValue(''); // Clear input
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  // 4. Filtering Logic
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="title">Tasks</h1>
        
        <form onSubmit={handleAddTask} className="input-group">
          <input
            type="text"
            className="task-input"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button 
            type="submit" 
            className="add-btn" 
            disabled={!inputValue.trim()}
            aria-label="Add task"
          >
            <PlusIcon />
          </button>
        </form>
      </div>

      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <li className="empty-state">
            {filter === 'completed' ? 'No completed tasks yet.' : 
             filter === 'active' ? 'You have no active tasks!' : 
             'Your task list is empty. Add a task above!'}
          </li>
        ) : (
          filteredTasks.map(task => (
            <li key={task.id} className="task-item">
              <label className="task-checkbox-container">
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                />
              </label>
              
              <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                {task.text}
              </span>
              
              <button 
                className="delete-btn" 
                onClick={() => handleDeleteTask(task.id)}
                aria-label="Delete task"
                title="Delete task"
              >
                <TrashIcon />
              </button>
            </li>
          ))
        )}
      </ul>

      {tasks.length > 0 && (
        <div className="footer">
          <span>{activeCount} {activeCount === 1 ? 'task' : 'tasks'} left</span>
          {tasks.some(t => t.completed) && (
             <button 
               className="delete-btn" 
               style={{ opacity: 1, padding: 0, fontSize: '0.85rem' }} 
               onClick={clearCompleted}
             >
               Clear completed
             </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
