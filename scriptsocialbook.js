// The class name is .settings-menu
var settingsMenu = document.querySelector(".settings-menu");
var darkBtn = document.getElementById("dark-btn");

// Function to toggle the settings menu height
function settingsMenuToggle() {
  if (settingsMenu) {
    settingsMenu.classList.toggle("settings-menu-height");
  }
}

// Toggle dark button state on click
if (darkBtn) {
  darkBtn.onclick = function () {
    darkBtn.classList.toggle("dark-btn-on");
    // Optionally, you can call settingsMenuToggle() here if you want to toggle the menu when dark mode is toggled
    // settingsMenuToggle();
  };
}
