const speakBtn = document.getElementById('speakBtn');
const liveRegion = document.getElementById('liveRegion');
const card = document.querySelector('.card');

// Function to speak text
function speak(text) {
  const msg = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(msg);
}

// Button click: speak profile info
speakBtn.addEventListener('click', () => {
  const text = "This is Rukhya Shaik, a Frontend Developer and Accessibility Advocate.";
  speak(text);
  liveRegion.textContent = "Profile info spoken."; // Update live region
});

// Automatic voice-over when card is focused
card.addEventListener('focus', () => {
  const text = "Focused on profile card: Rukhya Shaik, Frontend Developer, Accessibility Advocate.";
  speak(text);
  liveRegion.textContent = "Card focused.";
});

// Keyboard shortcut: press "i" key to speak info
document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'i') {
    const text = "Keyboard shortcut pressed: Speaking profile info.";
    speak(text);
    liveRegion.textContent = "Keyboard shortcut used.";
  }
});

