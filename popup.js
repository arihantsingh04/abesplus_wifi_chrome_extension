const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePass = document.getElementById("togglePass");
const connectBtn = document.getElementById("connectBtn");
const bookmarkBtn = document.getElementById("bookmarkBtn");
const modeToggle = document.getElementById("modeToggle");

// Load stored data
document.addEventListener("DOMContentLoaded", async () => {
  const data = await chrome.storage.local.get(["username", "password", "darkMode"]);

  if (data.username) usernameInput.value = data.username;
  if (data.password) passwordInput.value = data.password;

  if (data.darkMode) enableDark();
});

// Password toggle — icon swap
togglePass.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePass.classList.add("showing");
  } else {
    passwordInput.type = "password";
    togglePass.classList.remove("showing");
  }
});

// Theme
function enableDark() {
  document.body.classList.add("dark");
}

function enableLight() {
  document.body.classList.remove("dark");
}

modeToggle.addEventListener("click", async () => {
  const isDark = document.body.classList.contains("dark");

  if (isDark) {
    enableLight();
    await chrome.storage.local.set({ darkMode: false });
  } else {
    enableDark();
    await chrome.storage.local.set({ darkMode: true });
  }
});

// Connect
connectBtn.addEventListener("click", async () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    alert("enter credentials first");
    return;
  }

  await chrome.storage.local.set({ username, password });

  chrome.runtime.sendMessage({ action: "login" });

  window.close();
});

// Add bookmark
bookmarkBtn.addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "addBookmark" });
  alert("Bookmark added!");
});