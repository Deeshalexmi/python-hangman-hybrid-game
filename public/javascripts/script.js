document.addEventListener('DOMContentLoaded', () => {
  // Show character and dialog with a delay
  const character = document.querySelector('.character');
  const dialog = document.querySelector('.dialog');
  character.style.visibility = 'hidden';
  dialog.style.visibility = 'hidden';

  setTimeout(() => {
    character.style.visibility = 'visible';
    dialog.style.visibility = 'visible';
  }, 500); // Adjust the delay as needed
});