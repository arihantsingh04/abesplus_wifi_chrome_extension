(async function () {

  const { username, password } =
    await chrome.storage.local.get(["username", "password"]);

  if (!username || !password) return;

  function attemptLogin() {

    const userField = document.querySelector("#username");
    const passField = document.querySelector("#password");

    if (userField && passField) {

      userField.value = username;
      passField.value = password;

      userField.dispatchEvent(new Event("input", { bubbles: true }));
      passField.dispatchEvent(new Event("input", { bubbles: true }));

      // Force submit
      if (typeof submitRequest === "function") {
        submitRequest();
      } else {
        const loginBtn = document.querySelector("#loginbutton");
        if (loginBtn) loginBtn.click();
      }

      return true;
    }

    return false;
  }

  const interval = setInterval(() => {
    if (attemptLogin()) clearInterval(interval);
  }, 150);

})();
