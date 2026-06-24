const themeToggle = document.getElementById('themeToggle');
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskCategory = document.getElementById('taskCategory');
const taskList = document.getElementById('taskList');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');
const productivityScoreEl = document.getElementById('productivityScore');
const metricTotal = document.getElementById('metricTotal');
const metricCompleted = document.getElementById('metricCompleted');
const metricPending = document.getElementById('metricPending');
const metricProductivity = document.getElementById('metricProductivity');
const weeklyProgressValue = document.getElementById('weeklyProgressValue');
const focusTimeValue = document.getElementById('focusTimeValue');
const goalsValue = document.getElementById('goalsValue');
const weeklyProgressBar = document.getElementById('weeklyProgressBar');
const focusTimeBar = document.getElementById('focusTimeBar');
const goalsBar = document.getElementById('goalsBar');
const quoteText = document.getElementById('quoteText');
const quoteButton = document.getElementById('quoteButton');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('siteMenu');
const faqToggles = document.querySelectorAll('.faq-toggle');

const initialTasks = [
  { id: 1, title: 'Plan weekly focus sessions', category: 'Work', status: 'Active' },
  { id: 2, title: 'Read productivity insights', category: 'Learning', status: 'Active' },
  { id: 3, title: 'Review personal goals', category: 'Personal', status: 'Completed' },
];

const quotes = [
  'Small consistent actions create remarkable results.',
  'Focus on progress, not perfection.',
  'Your future is created by what you do today.',
  'A clear plan turns intention into achievement.',
  'The best work happens when your focus is aligned with purpose.',
];

let tasks = [];

const updateDashboardMetrics = () => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === 'Completed').length;
  const pending = total - completed;
  const productivity = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalTasksEl.textContent = total;
  completedTasksEl.textContent = completed;
  pendingTasksEl.textContent = pending;
  productivityScoreEl.textContent = `${productivity}%`;
  metricTotal.textContent = total;
  metricCompleted.textContent = completed;
  metricPending.textContent = pending;
  metricProductivity.textContent = `${productivity}%`;

  const weekly = Math.min(100, productivity + 12);
  const focus = Math.min(100, productivity + 3);
  const goals = Math.min(100, productivity + 18);

  weeklyProgressValue.textContent = `${weekly}%`;
  focusTimeValue.textContent = `${focus}%`;
  goalsValue.textContent = `${goals}%`;
  weeklyProgressBar.style.width = `${weekly}%`;
  focusTimeBar.style.width = `${focus}%`;
  goalsBar.style.width = `${goals}%`;
};

const createTaskElement = (task) => {
  const taskItem = document.createElement('div');
  taskItem.className = 'task-item';
  if (task.status === 'Completed') {
    taskItem.classList.add('completed');
  }

  taskItem.innerHTML = `
    <div class="task-header">
      <div>
        <h3 class="task-title">${task.title}</h3>
        <div class="task-meta">
          <span class="tag">${task.category}</span>
          <span class="tag">${task.status}</span>
        </div>
      </div>
      <select class="status-select" data-id="${task.id}">
        <option value="Active" ${task.status === 'Active' ? 'selected' : ''}>Active</option>
        <option value="Completed" ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
      </select>
    </div>
    <div class="task-actions">
      <button type="button" class="button button-secondary" data-action="complete" data-id="${task.id}">Complete</button>
      <button type="button" class="button button-secondary" data-action="delete" data-id="${task.id}">Delete</button>
    </div>
  `;

  return taskItem;
};

const renderTasks = () => {
  taskList.innerHTML = '';
  tasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });
  updateDashboardMetrics();
};

const addTask = (title, category) => {
  const newTask = {
    id: Date.now(),
    title,
    category,
    status: 'Active',
  };
  tasks.push(newTask);
  renderTasks();
};

const updateTaskStatus = (id, status) => {
  tasks = tasks.map((task) => (task.id === id ? { ...task, status } : task));
  renderTasks();
};

const completeTask = (id) => {
  updateTaskStatus(id, 'Completed');
};

const deleteTask = (id) => {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
};

const handleTaskActions = (event) => {
  const action = event.target.dataset.action;
  const id = Number(event.target.dataset.id);

  if (action === 'complete') {
    completeTask(id);
    return;
  }

  if (action === 'delete') {
    deleteTask(id);
  }
};

const handleStatusChange = (event) => {
  const id = Number(event.target.dataset.id);
  const status = event.target.value;
  updateTaskStatus(id, status);
};

const setTheme = (mode) => {
  const isDark = mode === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  localStorage.setItem('focusflowTheme', mode);
  document.querySelector('.theme-icon').textContent = isDark ? '☾' : '☀';
};

const initializeTheme = () => {
  const savedTheme = localStorage.getItem('focusflowTheme');
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }
};

const toggleTheme = () => {
  const currentMode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
  setTheme(currentMode === 'dark' ? 'light' : 'dark');
};

const generateQuote = () => {
  const index = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[index];
};

const initializeFaq = () => {
  faqToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const panel = toggle.nextElementSibling;
      const isOpen = panel.classList.contains('open');

      faqToggles.forEach((item) => {
        item.classList.remove('active');
        item.nextElementSibling.classList.remove('open');
      });

      if (!isOpen) {
        toggle.classList.add('active');
        panel.classList.add('open');
      }
    });
  });
};

const initializeApp = () => {
  tasks = [...initialTasks];
  initializeTheme();
  renderTasks();
  initializeFaq();

  taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = taskTitle.value.trim();
    const category = taskCategory.value;

    if (!title) return;
    addTask(title, category);
    taskTitle.value = '';
  });

  taskList.addEventListener('click', handleTaskActions);
  taskList.addEventListener('change', (event) => {
    if (event.target.classList.contains('status-select')) {
      handleStatusChange(event);
    }
  });

  themeToggle.addEventListener('click', toggleTheme);
  quoteButton.addEventListener('click', generateQuote);
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
    });
  });
};

window.addEventListener('DOMContentLoaded', initializeApp);
