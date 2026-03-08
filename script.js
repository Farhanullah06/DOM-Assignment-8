// script.js - Local Storage Demo
// All functionality using localStorage methods

// DOM Elements - Initialize first
const nameInput = document.getElementById('nameInput');
const saveBtn = document.getElementById('saveBtn');
const removeBtn = document.getElementById('removeBtn');
const displayName = document.getElementById('displayName');
const darkModeBtn = document.getElementById('darkModeBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const userNameStatus = document.getElementById('userNameStatus');
const darkModeStatus = document.getElementById('darkModeStatus');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');

// Storage Keys
const STORAGE_KEYS = {
    userName: 'userName',
    darkMode: 'darkMode'
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Show notification message
 * @param {string} message - Message to display
 */
function showNotification(message) {
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2500);
}

/**
 * Update the storage status display
 */
function updateStorageStatus() {
    // Get current values from localStorage
    const savedName = localStorage.getItem(STORAGE_KEYS.userName);
    const darkModeValue = localStorage.getItem(STORAGE_KEYS.darkMode);
    
    // Update status display
    userNameStatus.textContent = savedName ? `"${savedName}"` : 'null';
    darkModeStatus.textContent = darkModeValue || 'false';
}

// ============================================
// TASK 1 & 3: SAVE/UPDATE DATA TO LOCAL STORAGE
// ============================================

/**
 * Save or update name in localStorage
 */
function saveName() {
    const name = nameInput.value.trim();
    
    if (!name) {
        showNotification('Please enter a name first');
        nameInput.focus();
        return;
    }
    
    // Save to localStorage using setItem
    localStorage.setItem(STORAGE_KEYS.userName, JSON.stringify(name));
    
    // Update display
    displayName.textContent = name;
    
    // Clear input
    nameInput.value = '';
    
    // Update status
    updateStorageStatus();
    
    showNotification(`Name saved: "${name}"`);
}

// Event listener for save button
saveBtn.addEventListener('click', saveName);

// Allow Enter key to save
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveName();
    }
});

// ============================================
// TASK 2: DISPLAY SAVED DATA ON PAGE LOAD
// ============================================

/**
 * Load and display saved name on page load
 */
function loadSavedName() {
    // Get saved name from localStorage using getItem
    const savedName = localStorage.getItem(STORAGE_KEYS.userName);
    
    if (savedName) {
        // Parse the JSON string back to original value
        const name = JSON.parse(savedName);
        displayName.textContent = name;
    } else {
        displayName.textContent = 'No name saved yet';
    }
}

// ============================================
// TASK 4: REMOVE DATA FROM LOCAL STORAGE
// ============================================

/**
 * Remove saved name from localStorage
 */
function removeName() {
    const savedName = localStorage.getItem(STORAGE_KEYS.userName);
    
    if (!savedName) {
        showNotification('No name to remove');
        return;
    }
    
    // Remove from localStorage using removeItem
    localStorage.removeItem(STORAGE_KEYS.userName);
    
    // Clear display
    displayName.textContent = 'No name saved yet';
    
    // Update status
    updateStorageStatus();
    
    showNotification('Name removed successfully');
}

// Event listener for remove button
removeBtn.addEventListener('click', removeName);

// ============================================
// TASK 5: DARK MODE PERSISTENCE
// ============================================

/**
 * Toggle dark mode and save state
 */
function toggleDarkMode() {
    const body = document.body;
    const isDarkMode = body.classList.toggle('dark-mode');
    
    // Save dark mode state to localStorage
    // Using JSON.stringify for consistency with objects
    localStorage.setItem(STORAGE_KEYS.darkMode, JSON.stringify(isDarkMode));
    
    // Update status
    updateStorageStatus();
    
    showNotification(isDarkMode ? 'Dark mode enabled' : 'Light mode enabled');
}

/**
 * Load dark mode state on page load
 */
function loadDarkMode() {
    // Get saved dark mode state
    const savedDarkMode = localStorage.getItem(STORAGE_KEYS.darkMode);
    
    if (savedDarkMode) {
        // Parse JSON string back to boolean
        const isDarkMode = JSON.parse(savedDarkMode);
        
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        }
    }
}

// Event listener for dark mode button
darkModeBtn.addEventListener('click', toggleDarkMode);

// ============================================
// TASK 6: CLEAR ALL STORAGE
// ============================================

/**
 * Clear all data from localStorage
 */
function clearAllData() {
    // Check if there's anything to clear
    if (localStorage.length === 0) {
        showNotification('Storage is already empty');
        return;
    }
    
    // Clear all localStorage using clear()
    localStorage.clear();
    
    // Reset UI
    displayName.textContent = 'No name saved yet';
    document.body.classList.remove('dark-mode');
    nameInput.value = '';
    
    // Update status
    updateStorageStatus();
    
    showNotification('All data cleared successfully');
}

// Event listener for clear all button
clearAllBtn.addEventListener('click', clearAllData);

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the application
 */
function init() {
    // Load saved data on page load (Task 2)
    loadSavedName();
    
    // Load dark mode state (Task 5)
    loadDarkMode();
    
    // Update storage status display
    updateStorageStatus();
    
    console.log('Local Storage Demo initialized');
    console.log('Current localStorage:', localStorage);
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', init);