let currentPage = 0;
const totalPages = 5;

// DOM elements
const pages = document.querySelectorAll('.page');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageIndicator = document.getElementById('pageIndicator');
const dots = document.querySelectorAll('.dot');

// Audio element
const backgroundMusic = document.getElementById('backgroundMusic');


// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    showPage(0);
    updateNavigation();
    
    // Add event listeners
    prevBtn.addEventListener('click', goToPreviousPage);
    nextBtn.addEventListener('click', goToNextPage);
    
    // Add click listeners to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToPage(index));
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Initialize music auto-play
    initializeMusicAutoPlay();
    
    // Add touch/swipe support for mobile
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        if (!startX || !startY) return;
        
        let endX = e.changedTouches[0].clientX;
        let endY = e.changedTouches[0].clientY;
        
        let diffX = startX - endX;
        let diffY = startY - endY;
        
        // Only trigger if horizontal swipe is more significant than vertical
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                // Swipe left - go to next page
                goToNextPage();
            } else {
                // Swipe right - go to previous page
                goToPreviousPage();
            }
        }
        
        startX = 0;
        startY = 0;
    });
});

function showPage(pageIndex) {
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active', 'prev');
    });
    
    // Show current page
    pages[pageIndex].classList.add('active');
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === pageIndex);
    });
    
    // Update page indicator
    pageIndicator.textContent = `Page ${pageIndex + 1} of ${totalPages}`;
    
    // Add a subtle animation effect
    const messageCard = pages[pageIndex].querySelector('.message-card');
    messageCard.style.transform = 'scale(0.95)';
    setTimeout(() => {
        messageCard.style.transform = 'scale(1)';
    }, 100);
}

function goToNextPage() {
    if (currentPage < totalPages - 1) {
        currentPage++;
        showPage(currentPage);
        updateNavigation();
        
        // Add a heart animation
        createHeartAnimation();
    }
}

function goToPreviousPage() {
    if (currentPage > 0) {
        currentPage--;
        showPage(currentPage);
        updateNavigation();
        
        // Add a heart animation
        createHeartAnimation();
    }
}

function goToPage(pageIndex) {
    if (pageIndex >= 0 && pageIndex < totalPages) {
        currentPage = pageIndex;
        showPage(currentPage);
        updateNavigation();
        
        // Add a heart animation
        createHeartAnimation();
    }
}

function updateNavigation() {
    // Update button states
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages - 1;
    
    // Update button text for last page
    if (currentPage === totalPages - 1) {
        nextBtn.textContent = '❤️ Love You';
    } else {
        nextBtn.textContent = 'Next →';
    }
    
    // Update button text for first page
    if (currentPage === 0) {
        prevBtn.textContent = '💕 Start';
    } else {
        prevBtn.textContent = '← Previous';
    }
}

function handleKeyboardNavigation(e) {
    switch(e.key) {
        case 'ArrowLeft':
            goToPreviousPage();
            break;
        case 'ArrowRight':
            goToNextPage();
            break;
        case 'Home':
            goToPage(0);
            break;
        case 'End':
            goToPage(totalPages - 1);
            break;
    }
}

function createHeartAnimation() {
    // Create floating hearts animation
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💕';
            heart.style.position = 'fixed';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.opacity = '0.8';
            
            document.body.appendChild(heart);
            
            // Animate heart floating up
            const animation = heart.animate([
                { transform: 'translateY(0px) rotate(0deg)', opacity: 0.8 },
                { transform: 'translateY(-100px) rotate(360deg)', opacity: 0 }
            ], {
                duration: 2000,
                easing: 'ease-out'
            });
            
            animation.onfinish = () => {
                heart.remove();
            };
        }, i * 200);
    }
}

// Add some romantic effects
function addRomanticEffects() {
    // Add sparkle effect on page load
    const sparkles = ['✨', '💫', '⭐', '🌟'];
    
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every interval
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.fontSize = '15px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '999';
            sparkle.style.left = Math.random() * window.innerWidth + 'px';
            sparkle.style.top = Math.random() * window.innerHeight + 'px';
            sparkle.style.opacity = '0.7';
            
            document.body.appendChild(sparkle);
            
            const animation = sparkle.animate([
                { transform: 'scale(0) rotate(0deg)', opacity: 0.7 },
                { transform: 'scale(1) rotate(180deg)', opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            });
            
            animation.onfinish = () => {
                sparkle.remove();
            };
        }
    }, 3000);
}

// Start romantic effects after a short delay
setTimeout(addRomanticEffects, 2000);

// Add a special message when reaching the last page
function checkLastPage() {
    if (currentPage === totalPages - 1) {
        // Show a special popup or effect
        setTimeout(() => {
            const specialMessage = document.createElement('div');
            specialMessage.innerHTML = `
                <div style="
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
                    color: white;
                    padding: 30px;
                    border-radius: 20px;
                    text-align: center;
                    font-family: 'Dancing Script', cursive;
                    font-size: 1.5rem;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                    z-index: 2000;
                    animation: fadeInOut 3s ease-in-out;
                ">
                    <p>You've reached the end of my love messages!</p>
                    <p>But my love for you is endless... ❤️</p>
                </div>
            `;
            
            // Add CSS for animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                    20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(specialMessage);
            
            setTimeout(() => {
                specialMessage.remove();
                style.remove();
            }, 3000);
        }, 1000);
    }
}

// Update the showPage function to include the last page check
const originalShowPage = showPage;
showPage = function(pageIndex) {
    originalShowPage(pageIndex);
    checkLastPage();
};

// Music Auto-Play Functions
function initializeMusicAutoPlay() {
    // Set volume to a comfortable level
    backgroundMusic.volume = 0.7;
    
    // Try to auto-play the M1.mp3 song
    setTimeout(() => {
        playMusic();
    }, 500);
    
    // Also try to play on any user interaction
    document.addEventListener('click', function() {
        if (backgroundMusic.paused) {
            playMusic();
        }
    }, { once: true });
    
    // Try to play on touch/swipe
    document.addEventListener('touchstart', function() {
        if (backgroundMusic.paused) {
            playMusic();
        }
    }, { once: true });
}

function playMusic() {
    backgroundMusic.play().then(() => {
        console.log('M1.mp3 started playing successfully!');
    }).catch(error => {
        console.log('Could not auto-play M1.mp3:', error);
        // Show a message to user about clicking to play music
        showPlayMusicMessage();
    });
}

function showPlayMusicMessage() {
    const playMessage = document.createElement('div');
    playMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
            color: white;
            padding: 15px 20px;
            border-radius: 15px;
            font-family: 'Dancing Script', cursive;
            font-size: 1.1rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 2000;
            animation: slideInRight 0.5s ease-out;
            max-width: 250px;
        ">
            <p>🎵 Click anywhere to start the romantic music!</p>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(playMessage);
    
    // Remove message after 4 seconds
    setTimeout(() => {
        playMessage.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => {
            playMessage.remove();
            style.remove();
        }, 500);
    }, 4000);
}

