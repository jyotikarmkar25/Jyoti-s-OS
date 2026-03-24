const startMenu = document.getElementById('start-menu');
const startBtn = document.querySelector('.start-btn');
const windowLayer = document.getElementById('window-layer');
let highestZ = 100;


function updateClock() {
    const clockElement = document.getElementById('digital-clock');
    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
    // Formatting for double digits
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}


// Update clock every second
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

// Close start menu when clicking outside
document.addEventListener('click', (e) => {
    if (startMenu.classList.contains('active') && !startMenu.contains(e.target) && !startBtn.contains(e.target)) {
        startMenu.classList.remove('active');
    }
});


// Window Management
function createWindow(appName, iconClass) {
    const windowId = `window-${Date.now()}`;
    const windowEl = document.createElement('div');
    windowEl.className = 'app-window';
    windowEl.id = windowId;
    windowEl.style.zIndex = ++highestZ;

    
    // Initial position (center-ish)
    const offset = (document.querySelectorAll('.app-window').length * 20) % 200;
    windowEl.style.top = `${100 + offset}px`;
    windowEl.style.left = `${150 + offset}px`;
    
    windowEl.innerHTML = `
        <div class="title-bar">
            <div class="window-title">
                <i class="fas ${iconClass}"></i>
                <span>${appName}</span>
            </div>
            <div class="window-controls">
                <div class="control minimize"></div>
                <div class="control maximize"></div>
                <div class="control close"></div>
            </div>
        </div>
        <div class="window-content">
            <div class="placeholder-text">Welcome to ${appName}! Content coming soon...</div>
        </div>
    `;
    
    windowLayer.appendChild(windowEl);
    
    // Close functionality
    const closeBtn = windowEl.querySelector('.control.close');
    closeBtn.addEventListener('click', () => {
        windowEl.classList.add('window-closing');
        setTimeout(() => windowEl.remove(), 200);
    });
    
    // Minimize (simple toggle for now)
    const minBtn = windowEl.querySelector('.control.minimize');
    minBtn.addEventListener('click', () => {
        windowEl.style.display = 'none';
        // Future: add to taskbar
    });
    
    // Bring to front on click
    windowEl.addEventListener('mousedown', () => {
        windowEl.style.zIndex = ++highestZ;
    });
    
    makeDraggable(windowEl);
    
    // Close start menu if open
    startMenu.classList.remove('active');
}

function makeDraggable(element) {
    const titleBar = element.querySelector('.title-bar');
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    
    titleBar.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // Get the mouse cursor position at startup
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        // Call a function whenever the cursor moves
        document.onmousemove = elementDrag;
        
        // Also bring to front when starting to drag
        element.style.zIndex = ++highestZ;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // Calculate the new cursor position
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // Set the element's new position
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        // Stop moving when mouse button is released
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

// Icon Click Interactions
document.querySelectorAll('.icon, .menu-item').forEach(item => {
    item.addEventListener('click', () => {
        const appName = item.getAttribute('data-app');
        const iconClass = item.getAttribute('data-icon');
        createWindow(appName, iconClass);
    });
});
