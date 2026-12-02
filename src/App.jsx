import { useState } from 'react';
import TodoItem from './TodoItem.jsx';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review React components', completed: true, priority: 'Medium' },
    { id: 2, text: 'Finish the project proposal', completed: false, priority: 'High' },
    { id: 3, text: 'Plan tomorrow’s study session', completed: false, priority: 'Low' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');

  karan harami = kumbhkaran harami

  const addTask = (event) => {
    event.preventDefault();
    const text = inputValue.trim();
    if (!text) return;
    setTasks([...tasks, { id: Date.now(), text, completed: false, priority }]);
    setInputValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const updateTask = (id, text) => {
    setTasks(tasks.map((task) => task.id === id ? { ...task, text } : task));
  };

  const changePriority = (id, nextPriority) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, priority: nextPriority } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;
  const today = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  }).format(new Date());

  return (
    <main className="app-shell">
      <section className="todo-card" aria-labelledby="todo-title">
        <header className="app-header">
          <div>
            <p className="date-label">{today}</p>
            <h1 id="todo-title">My day</h1>
          </div>
          <div className="avatar" aria-label="Profile">AM</div>
        </header>

        <div className="progress-panel">
          <div className="progress-copy">
            <div>
              <span className="progress-kicker">Daily progress</span>
              <strong>{completedCount} of {tasks.length} complete</strong>
            </div>
            <span className="progress-value">{progress}%</span>
          </div>
          <div className="progress-track" aria-label={`${progress}% complete`}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <form className="task-form" onSubmit={addTask}>
          <div className="input-wrap">
            <span className="plus-icon" aria-hidden="true">+</span>
            <input
              type="text"
              placeholder="What needs to be done?"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              aria-label="New task"
            />
          </div>
          <select
            className="priority-input"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Task priority"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <button className="add-button" type="submit">Add task</button>
        </form>

        <div className="task-toolbar">
          <div className="filters" role="tablist" aria-label="Filter tasks">
            {['All', 'Active', 'Completed'].map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={filter === name}
                className={filter === name ? 'filter active' : 'filter'}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          {completedCount > 0 && (
            <button
              className="clear-button"
              type="button"
              onClick={() => setTasks(tasks.filter((task) => !task.completed))}
            >
              Clear completed
            </button>
          )}
        </div>

        <div className="task-list">
          {visibleTasks.map((item) => (
            <TodoItem
              key={item.id}
              task={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onUpdate={updateTask}
              onPriorityChange={changePriority}
            />
          ))}
          {visibleTasks.length === 0 && (
            <div className="empty-state">
              <div className="empty-check">✓</div>
              <h2>{filter === 'Completed' ? 'Nothing completed yet' : 'You’re all clear'}</h2>
              <p>{filter === 'Completed' ? 'Completed tasks will appear here.' : 'Add a task when something comes to mind.'}</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
