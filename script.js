// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const hourHand = document.getElementById('hour');
    const minuteHand = document.getElementById('min');
    const secondHand = document.getElementById('sec');
    const digitalClock = document.getElementById('digital-clock');
    
    function updateClock() {
        // Get current time
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        
        // Calculate rotation angles
        const hourRotation = 30 * hours + minutes / 2;
        const minuteRotation = 6 * minutes;
        const secondRotation = 6 * seconds;
        
        // Apply rotations to clock hands
        hourHand.style.transform = `rotate(${hourRotation}deg)`;
        minuteHand.style.transform = `rotate(${minuteRotation}deg)`;
        secondHand.style.transform = `rotate(${secondRotation}deg)`;
        
        // Update digital clock
        const formattedHours = hours.toString().padStart(2, '0');
        const formattedMinutes = minutes.toString().padStart(2, '0');
        const formattedSeconds = seconds.toString().padStart(2, '0');
        digitalClock.textContent = `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    }
    
    // Update clock immediately and then every second
    updateClock();
    setInterval(updateClock, 1000);
});