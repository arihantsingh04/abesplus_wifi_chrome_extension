<p align="center">
  <img src="icons/icon128.png" width="128" height="128" alt="ABES+ Connect Icon"/>
</p>

# ABES+ Connect Chrome Extension

Quickly login to ABES WiFi portal with saved credentials and optional bookmark. Stylish dark mode popup included.

---

## Features

- **Instant Login** – Automatically fills username and password and clicks “Sign In.”
- **Save Credentials** – Enter once; stored securely in Chrome storage for future use.
- **Dark Mode** – Modern popup with light/dark toggle.
- **Show/Hide Password** – Reveal or hide your password easily.
- **Quick Bookmark** – Add a one-click bookmark to open the WiFi portal and auto-login.
- **Keyboard Shortcut** – Trigger login instantly without opening the popup.
- **Auto-close Tab** – After successful login, the tab closes automatically.

---

## Installation

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the extension folder.

---

## Usage

### First-time Setup

1. Click the extension icon to open the popup.
2. Enter your **username** and **password**.
3. Click **Connect**. The extension opens the ABES portal, logs you in, and closes the tab automatically.
4. Optionally, click **Add Quick Bookmark** to create a bookmark that auto-logs in when clicked.

### Subsequent Logins

- Open the extension and click **Connect**, OR  
- Use the **keyboard shortcut** (`Ctrl+Shift+L` on Windows / `Cmd+Shift+L` on Mac), OR  
- Click the auto-login **bookmark**.

### Dark Mode

- Toggle the dark mode icon in the popup.
- Your theme preference is saved for future use.

### Password Visibility

- Click the **show/hide** button to reveal or hide your saved password.

---

## Keyboard Shortcuts

- **Ctrl+Shift+L (Windows)** / **Cmd+Shift+L (Mac)** → Trigger auto-login instantly.  
  *(Shortcut can be changed in `chrome://extensions/shortcuts`.)*

---

## Folder Structure

/abesplus-connect
│
├── background.js # Background service worker: handles login & bookmarks
├── content.js # Auto-login script injected into portal page
├── popup.html # Extension popup
├── popup.js # Handles popup UI interactions
├── manifest.json # Extension metadata & permissions
└── /icons # Extension icons
├── icon16.png
├── icon32.png
├── icon48.png
└── icon128.png


---

## Permissions

- **storage** – Store username, password, and dark mode preference.  
- **tabs** – Open the portal in a new tab.  
- **scripting** – Inject auto-login code into the portal page.  
- **bookmarks** – Create the “ABES WiFi Connect” bookmark.

---

## Notes

- **Bookmarks Bar must be visible** (Ctrl+Shift+B) for the bookmark button to work.  
- **Managed Chrome devices** may block bookmark creation or scripting; ensure your device allows extensions.  
- The extension is intended **for personal/college use only**. Do not share credentials publicly.

---

## Contributing

- You can add features like **auto-reconnect**, **status notifications**, or **adaptive icons**.  
- Ensure content scripts remain compatible with portal updates.

---

## License

MIT License – free for personal and educational use.
