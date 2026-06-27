/**
 * myguider CORE SCRIPT
 * Organized by: Nav Logic, API Integration, and UI Interactions
 */

// 1. NAVBAR TRANSITION
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (nav) {
        window.scrollY > 50 
            ? nav.classList.add('nav-scrolled') 
            : nav.classList.remove('nav-scrolled');
    }
});

// 2. API CONNECTION PLACEMENT
const apiStatusText = document.getElementById('api-status-text');
const apiIndicator = document.getElementById('api-indicator');

/**
 * Connects to background infrastructure to surface server operational capacity
 */
async function initializeGuiderAPI() {
    const API_ENDPOINT = 'https://api.github.com/zen'; 

    try {
        const response = await fetch(API_ENDPOINT);
        if (!response.ok) throw new Error('API Offline');
        
        if (apiStatusText && apiIndicator) {
            apiStatusText.innerText = "System Online";
            apiStatusText.className = "text-emerald-400"; // Dynamic color shift using tailwind classes safely
            apiIndicator.style.opacity = "1";
            apiIndicator.classList.add('text-emerald-400');
        }

    } catch (error) {
        if (apiStatusText && apiIndicator) {
            apiStatusText.innerText = "Local Mode";
            apiStatusText.className = "text-rose-400";
            apiIndicator.style.opacity = "1";
            apiIndicator.classList.add('text-rose-400');
        }
        console.warn("MyGuider API: Could not reach server. Using local cache.");
    }
}

// 3. BUTTON CLICK INTERACTION
const exploreBtn = document.getElementById('cta-button');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        console.log("Exploring MyGuider...");
        
        // Target the internal text container dynamically if it exists, or update layout text
        const textSpan = exploreBtn.querySelector('span');
        if (textSpan) {
            textSpan.innerHTML = "LAUNCHING...";
        } else {
            exploreBtn.innerHTML = "LAUNCHING...";
        }
        
        setTimeout(() => {
            alert("Initializing secure browsing environment...");
            if (textSpan) {
                textSpan.innerHTML = "GO EXPLORE";
            } else {
                exploreBtn.innerHTML = "GO EXPLORE";
            }
        }, 1000);
    });
}

// Trigger API call safely on context render loading completion
document.addEventListener('DOMContentLoaded', initializeGuiderAPI);