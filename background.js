chrome.runtime.onMessage.addListener(async (message) => {

  // ==========================
  // LOGIN LOGIC (UNCHANGED)
  // ==========================
  if (message.action === "login") {

    const { username, password } =
      await chrome.storage.local.get(["username", "password"]);

    const tab = await chrome.tabs.create({
      url: "https://192.168.1.254:8090/httpclient.html",
      active: false
    });

    chrome.tabs.onUpdated.addListener(function listener(tabId, info) {

      if (tabId === tab.id && info.status === "complete") {

        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          world: "MAIN",
          func: (username, password) => {

            function waitForElement(selector) {
              return new Promise(resolve => {
                const interval = setInterval(() => {
                  const el = document.querySelector(selector);
                  if (el) {
                    clearInterval(interval);
                    resolve(el);
                  }
                }, 100);
              });
            }

            (async () => {

              const userField = await waitForElement("#username");
              const passField = await waitForElement("#password");

              userField.value = username;
              passField.value = password;

              userField.dispatchEvent(new Event("input", { bubbles: true }));
              passField.dispatchEvent(new Event("input", { bubbles: true }));

              userField.dispatchEvent(new Event("change", { bubbles: true }));
              passField.dispatchEvent(new Event("change", { bubbles: true }));

              if (typeof window.submitRequest === "function") {
                window.submitRequest();
              } else {
                const script = document.createElement("script");
                script.textContent = "submitRequest();";
                document.documentElement.appendChild(script);
                script.remove();
              }

              const successCheck = setInterval(() => {
                const caption = document.querySelector("#signin-caption");
                if (caption && caption.innerText.includes(username)) {
                  clearInterval(successCheck);
                  setTimeout(() => window.close(), 1000);
                }
              }, 500);

            })();

          },
          args: [username, password]
        });

        chrome.tabs.onUpdated.removeListener(listener);
      }

    });

  }

  // ==========================
  // BOOKMARK CREATION (FIXED)
  // ==========================
  if (message.action === "addBookmark") {

    try {

      const results = await chrome.bookmarks.search({
        title: "ABES WiFi Connect"
      });

      if (results.length > 0) {
        console.log("Bookmark already exists");
        return;
      }

      const tree = await chrome.bookmarks.getTree();
      const bookmarksBar = tree[0]?.children?.[0];

      if (!bookmarksBar) {
        console.error("Bookmarks Bar not found!");
        return;
      }

      const newBookmark = await chrome.bookmarks.create({
        parentId: bookmarksBar.id,
        title: "ABES WiFi Connect",
        url: "https://192.168.1.254:8090/httpclient.html"
      });

      console.log("Bookmark added successfully:", newBookmark);

    } catch (err) {
      console.error("Bookmark error:", err);
    }

  }

});