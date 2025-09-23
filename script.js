// DOM elements
const taskNameInput = document.getElementById('task-name');
const categoryInput = document.getElementById('category');
const deadlineInput = document.getElementById('deadline');
const statusInput = document.getElementById('status');
const addTaskBtn = document.getElementById('add-task-btn');
const taskListTable = document.getElementById('task-list');
const taskListBody = document.getElementById('task-list-body');
const filterStatus = document.getElementById('filter-status');
const filterCategory = document.getElementById('filter-category');

// Task array
let tasks = loadTasksFromLocalStorage();

// Initial rendering
displayTasks();

// Add task event
addTaskBtn.addEventListener('click', addTask);

// Filter change events
filterStatus.addEventListener('change', applyFilters);
filterCategory.addEventListener('change', applyFilters);

function addTask() {
  const taskName = taskNameInput.value.trim();
  const category = categoryInput.value;
  const deadline = deadlineInput.value;
  const status = statusInput.value;

  if (!taskName || !category || !deadline || !status) {
    alert('Please fill in all fields.');
    return;
  }

  const newTask = {
    taskName,
    category,
    deadline,
    status
  };

  tasks.push(newTask);
  saveTasksToLocalStorage();
  displayTasks();

  // Clear inputs
  taskNameInput.value = '';
  categoryInput.selectedIndex = 0;
  deadlineInput.value = '';
  statusInput.selectedIndex = 0;
}

function displayTasks(filteredTasks = tasks) {
  taskListBody.innerHTML = '';

  const today = new Date().toISOString().split('T')[0];

  filteredTasks.forEach((task, index) => {
    const tr = document.createElement('tr');
    const isOverdue = task.deadline < today && task.status !== 'completed';

    tr.innerHTML = `
      <td><strong>${task.taskName}</strong></td>
      <td>${task.category}</td>
      <td>${task.deadline} ${isOverdue ? '<span style="color:red;">(Overdue)</span>' : ''}</td>
      <td>
        <select data-index="${index}" class="status-dropdown">
          <option value="pending" ${task.status === 'pending' ? 'selected' : ''}>Pending</option>
          <option value="inprogress" ${task.status === 'inprogress' ? 'selected' : ''}>In Progress</option>
          <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Completed</option>
        </select>
      </td>
    `;

    taskListBody.appendChild(tr);
  });

  // Add event listeners to each status dropdown
  document.querySelectorAll('.status-dropdown').forEach(dropdown => {
    dropdown.addEventListener('change', (e) => {
      const index = e.target.dataset.index;
      tasks[index].status = e.target.value;
      saveTasksToLocalStorage();
      displayTasks(); // Re-render with potential overdue updates
    });
  });
}

function applyFilters() {
  const status = filterStatus.value;
  const category = filterCategory.value;

  const filtered = tasks.filter(task => {
    const statusMatch = !status || task.status === status;
    const categoryMatch = !category || task.category === category;
    return statusMatch && categoryMatch;
  });

  displayTasks(filtered);
}

// LocalStorage functions
function saveTasksToLocalStorage() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasksFromLocalStorage() {
  const data = localStorage.getItem('tasks');
  return data ? JSON.parse(data) : [];
};
