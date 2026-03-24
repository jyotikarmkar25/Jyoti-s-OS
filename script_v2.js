const startMenu = document.getElementById('start-menu');
const startBtn = document.querySelector('.start-btn');
const windowLayer = document.getElementById('window-layer');
let highestZ = 100;
let productivityScore = parseInt(localStorage.getItem('jyotios_score') || '0');

// Quotes for notifications
const MOTIVATIONAL_QUOTES = [
    "Believe in yourself and all that you are.",
    "The secret of getting ahead is getting started.",
    "Don't stop until you're proud.",
    "Focus on being productive instead of busy.",
    "Your education is a dress rehearsal for a life that is yours to lead."
];

// Notification System
function showNotification(message) {
    const notifyContainer = document.getElementById('notification-container') || createNotifyContainer();
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notify-icon"><i class="fas fa-lightbulb"></i></div>
        <div class="notify-content">
            <div class="notify-title">JyotiOS Tip</div>
            <div class="notify-text">${message}</div>
        </div>
    `;
    notifyContainer.appendChild(notification);
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

function createNotifyContainer() {
    const container = document.createElement('div');
    container.id = 'notification-container';
    document.body.appendChild(container);
    return container;
}

// Productivity Score Logic
function updateScore(points) {
    productivityScore += points;
    localStorage.setItem('jyotios_score', productivityScore);
    const scoreDisplay = document.getElementById('prod-score');
    if (scoreDisplay) scoreDisplay.textContent = productivityScore;
    showNotification(`Productivity Score +${points}! Total: ${productivityScore}`);
}

// Start motivational notifications
setInterval(() => {
    const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
    showNotification(quote);
}, 120000); // Every 2 minutes for demo

// Clock Functionality
function updateClock() {
    const clockElement = document.getElementById('digital-clock');
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock();

// Start Menu Toggle
function toggleStartMenu() {
    startMenu.classList.toggle('active');
}
startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleStartMenu();
});
document.addEventListener('click', (e) => {
    if (startMenu.classList.contains('active') && !startMenu.contains(e.target) && !startBtn.contains(e.target)) {
        startMenu.classList.remove('active');
    }
});

// App Content Rendering
const APP_CONTENT = {
    'Notes': () => {
        const savedNotes = localStorage.getItem('jyotios_notes') || '';
        return `
            <div class="notes-app">
                <textarea placeholder="Start typing your notes here..." id="notes-textarea">${savedNotes}</textarea>
            </div>
        `;
    },
    'Calculator': () => `
        <div class="calc-app">
            <div class="calc-display" id="calc-display">0</div>
            <div class="calc-grid">
                <button class="btn clear">C</button><button class="btn operator">/</button><button class="btn operator">*</button><button class="btn operator">DEL</button>
                <button class="btn">7</button><button class="btn">8</button><button class="btn">9</button><button class="btn operator">-</button>
                <button class="btn">4</button><button class="btn">5</button><button class="btn">6</button><button class="btn operator">+</button>
                <button class="btn">1</button><button class="btn">2</button><button class="btn">3</button><button class="btn equal">=</button>
                <button class="btn zero">0</button><button class="btn">.</button>
            </div>
        </div>
    `,
    'To-Do': () => {
        const savedTasks = JSON.parse(localStorage.getItem('jyotios_tasks') || '[]');
        const taskListHtml = savedTasks.map(t => `
            <li class="todo-item ${t.completed ? 'completed' : ''}" data-id="${t.id}">
                <input type="checkbox" ${t.completed ? 'checked' : ''}>
                <span>${t.text}</span>
                <i class="fas fa-trash delete-task"></i>
            </li>
        `).join('');
        return `
            <div class="todo-app">
                <div class="todo-input-group">
                    <input type="text" placeholder="Add a new task..." id="todo-input">
                    <button id="add-task-btn"><i class="fas fa-plus"></i></button>
                </div>
                <ul id="todo-list">${taskListHtml}</ul>
            </div>
        `;
    },
    'Pomodoro': () => `
        <div class="pomodoro-app">
            <div class="timer-display" id="timer-display">25:00</div>
            <div class="timer-controls">
                <button id="timer-start"><i class="fas fa-play"></i> Start</button>
                <button id="timer-pause"><i class="fas fa-pause"></i> Pause</button>
                <button id="timer-reset"><i class="fas fa-undo"></i> Reset</button>
            </div>
            <div class="timer-status">Focus Session</div>
        </div>
    `,
    'Study Planner': () => `
        <div class="planner-app">
            <div class="planner-header">
                <input type="text" id="planner-input" placeholder="Block title (e.g., Math Study)">
                <input type="time" id="planner-time">
                <button id="add-block-btn"><i class="fas fa-plus"></i></button>
            </div>
            <div class="planner-list" id="planner-list"></div>
        </div>
    `,
    'Assignment Tracker': () => `
        <div class="tracker-app">
            <div class="tracker-header">
                <input type="text" id="assign-name" placeholder="Assignment Name">
                <input type="date" id="assign-date">
                <button id="add-assign-btn">Add</button>
            </div>
            <table class="tracker-table">
                <thead><tr><th>Task</th><th>Deadline</th><th>Action</th></tr></thead>
                <tbody id="tracker-body"></tbody>
            </table>
        </div>
    `,
    'Settings': () => `
        <div class="wallpaper-app">
            <div class="wp-thumb" data-wp="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80">
                <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80">
            </div>
            <div class="wp-thumb" data-wp="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80">
            </div>
            <div class="wp-thumb" data-wp="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80">
                <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80">
            </div>
            <div class="wp-thumb" data-wp="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80">
                <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80">
            </div>
        </div>
    `
};

// Window Management
function createWindow(appName, iconClass) {
    const windowId = `window-${Date.now()}`;
    const windowEl = document.createElement('div');
    windowEl.className = 'app-window';
    windowEl.id = windowId;
    windowEl.style.zIndex = ++highestZ;
    const offset = (document.querySelectorAll('.app-window').length * 30) % 200;
    windowEl.style.top = `${80 + offset}px`;
    windowEl.style.left = `${120 + offset}px`;

    const cleanAppName = appName === 'To-Do List' ? 'To-Do' : appName;
    const contentHtml = APP_CONTENT[cleanAppName] ? APP_CONTENT[cleanAppName]() : `<div class="placeholder-text">Welcome to ${appName}! Content coming soon...</div>`;

    windowEl.innerHTML = `
        <div class="title-bar">
            <div class="window-title"><i class="fas ${iconClass}"></i> <span>${appName}</span></div>
            <div class="window-controls">
                <div class="control minimize"></div>
                <div class="control maximize"></div>
                <div class="control close"></div>
            </div>
        </div>
        <div class="window-content">${contentHtml}</div>
    `;
    windowLayer.appendChild(windowEl);
    initAppLogic(cleanAppName, windowEl);
    
    // Window Controls
    windowEl.querySelector('.control.close').addEventListener('click', () => {
        windowEl.classList.add('window-closing');
        setTimeout(() => windowEl.remove(), 200);
    });
    windowEl.querySelector('.control.minimize').addEventListener('click', () => { windowEl.style.display = 'none'; });
    windowEl.querySelector('.control.maximize').addEventListener('click', () => { /* Maximize logic */ });
    windowEl.addEventListener('mousedown', () => { windowEl.style.zIndex = ++highestZ; });
    
    makeDraggable(windowEl);
    startMenu.classList.remove('active');
}

function initAppLogic(appName, container) {
    if (appName === 'Notes') {
        const textarea = container.querySelector('#notes-textarea');
        textarea.addEventListener('input', (e) => localStorage.setItem('jyotios_notes', e.target.value));
    } else if (appName === 'Calculator') {
        const display = container.querySelector('#calc-display');
        let currentInput = '0';
        container.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const val = btn.textContent;
                if (val === 'C') currentInput = '0';
                else if (val === 'DEL') currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
                else if (val === '=') { try { currentInput = eval(currentInput).toString(); } catch { currentInput = 'Error'; } }
                else currentInput = currentInput === '0' ? val : currentInput + val;
                display.textContent = currentInput;
            });
        });
    } else if (appName === 'To-Do') {
        const input = container.querySelector('#todo-input');
        const list = container.querySelector('#todo-list');
        const saveTasks = () => {
            const tasks = Array.from(list.children).map(li => ({
                id: li.dataset.id, text: li.querySelector('span').textContent, completed: li.classList.contains('completed')
            }));
            localStorage.setItem('jyotios_tasks', JSON.stringify(tasks));
        };
        container.querySelector('#add-task-btn').addEventListener('click', () => {
            if (!input.value) return;
            const li = document.createElement('li');
            li.className = 'todo-item';
            li.dataset.id = Date.now();
            li.innerHTML = `<input type="checkbox"><span>${input.value}</span><i class="fas fa-trash delete-task"></i>`;
            list.appendChild(li);
            input.value = '';
            saveTasks();
            updateScore(5); // Points for adding a task
        });
        list.addEventListener('change', (e) => { 
            if (e.target.type === 'checkbox') { 
                e.target.parentElement.classList.toggle('completed'); 
                saveTasks(); 
                if (e.target.checked) updateScore(10); // Points for completing a task
            } 
        });
        list.addEventListener('click', (e) => { if (e.target.classList.contains('delete-task')) { e.target.parentElement.remove(); saveTasks(); } });
    } else if (appName === 'Pomodoro') {
        const display = container.querySelector('#timer-display');
        let timeLeft = 25 * 60;
        let timerId = null;
        const updateDisplay = () => {
            const m = Math.floor(timeLeft / 60);
            const s = timeLeft % 60;
            display.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
        };
        container.querySelector('#timer-start').addEventListener('click', () => {
            if (timerId) return;
            timerId = setInterval(() => { 
                timeLeft--; 
                updateDisplay(); 
                if (timeLeft <= 0) { 
                    clearInterval(timerId); 
                    timerId = null;
                    updateScore(50); // Big points for completing a Pomodoro!
                    showNotification('Great job! You finished a focus session.');
                    alert('Time is up!'); 
                } 
            }, 1000);
        });
        container.querySelector('#timer-pause').addEventListener('click', () => { clearInterval(timerId); timerId = null; });
        container.querySelector('#timer-reset').addEventListener('click', () => { clearInterval(timerId); timerId = null; timeLeft = 25 * 60; updateDisplay(); });
    } else if (appName === 'Study Planner') {
        const input = container.querySelector('#planner-input');
        const time = container.querySelector('#planner-time');
        const list = container.querySelector('#planner-list');
        container.querySelector('#add-block-btn').addEventListener('click', () => {
            if (!input.value) return;
            const block = document.createElement('div');
            block.className = 'planner-block';
            block.innerHTML = `<span>${time.value || '--:--'}</span> <strong>${input.value}</strong>`;
            list.appendChild(block);
            input.value = '';
            updateScore(15);
        });
    } else if (appName === 'Assignment Tracker') {
        const name = container.querySelector('#assign-name');
        const date = container.querySelector('#assign-date');
        const body = container.querySelector('#tracker-body');
        container.querySelector('#add-assign-btn').addEventListener('click', () => {
            if (!name.value) return;
            const row = document.createElement('tr');
            row.innerHTML = `<td>${name.value}</td><td>${date.value || 'No date'}</td><td><button class="done-btn">Done</button></td>`;
            body.appendChild(row);
            row.querySelector('.done-btn').addEventListener('click', () => { row.remove(); updateScore(30); });
            name.value = '';
        });
    } else if (appName === 'Settings') {
        container.querySelectorAll('.wp-thumb').forEach(thumb => {
            thumb.addEventListener('click', () => {
                const wpUrl = thumb.getAttribute('data-wp');
                document.querySelector('.desktop').style.backgroundImage = `url('${wpUrl}')`;
                container.querySelectorAll('.wp-thumb').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                showNotification('Wallpaper updated!');
            });
        });
    }
}

function makeDraggable(element) {
    const titleBar = element.querySelector('.title-bar');
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    titleBar.onmousedown = (e) => {
        pos3 = e.clientX; pos4 = e.clientY;
        document.onmouseup = () => { document.onmouseup = null; document.onmousemove = null; };
        document.onmousemove = (e) => {
            pos1 = pos3 - e.clientX; pos2 = pos4 - e.clientY;
            pos3 = e.clientX; pos4 = e.clientY;
            element.style.top = (element.offsetTop - pos2) + "px";
            element.style.left = (element.offsetLeft - pos1) + "px";
        };
        element.style.zIndex = ++highestZ;
    };
}

document.querySelectorAll('.icon, .menu-item').forEach(item => {
    item.addEventListener('click', () => {
        createWindow(item.getAttribute('data-app'), item.getAttribute('data-icon'));
    });
});
