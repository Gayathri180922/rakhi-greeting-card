// Get elements
const envelope = document.getElementById('envelope');
const envelopeSection = document.getElementById('envelopeSection');
const cardSection = document.getElementById('cardSection');
const resetButton = document.getElementById('resetButton');

// Add click event to envelope
envelope.addEventListener('click', function() {
    // Add opening class to trigger animation
    envelope.classList.add('opening');
    
    // After animation completes, show the card
    setTimeout(function() {
        envelopeSection.style.display = 'none';
        cardSection.style.display = 'block';
    }, 800); // Match the CSS animation duration
});

// Reset button to go back to envelope
resetButton.addEventListener('click', function() {
    // Reset envelope state
    envelope.classList.remove('opening');
    
    // Show envelope section again
    envelopeSection.style.display = 'block';
    cardSection.style.display = 'none';
});

// Optional: Add keyboard support - press 'r' to reset
document.addEventListener('keydown', function(event) {
    if (event.key === 'r' || event.key === 'R') {
        if (cardSection.style.display === 'block') {
            resetButton.click();
        }
    }
});

// Optional: Animate envelope on hover for visual feedback
envelope.addEventListener('mouseenter', function() {
    if (!envelope.classList.contains('opening')) {
        envelope.style.transform = 'scale(1.05)';
    }
});

envelope.addEventListener('mouseleave', function() {
    envelope.style.transform = 'scale(1)';
});
