document.addEventListener("DOMContentLoaded", function () {
  var widget = document.querySelector(".reactions");
  if (!widget) return;

  var postId = widget.getAttribute("data-post");
  var KEY = "collot-colombero-reactions";

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function save(store) {
    localStorage.setItem(KEY, JSON.stringify(store));
  }

  var store = load();
  var mine = store[postId] || {};
  var buttons = widget.querySelectorAll("button.reaction");

  function render() {
    buttons.forEach(function (b) {
      var emoji = b.getAttribute("data-emoji");
      var active = !!mine[emoji];
      b.classList.toggle("active", active);
      b.querySelector(".count").textContent = active ? "1" : "0";
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var emoji = b.getAttribute("data-emoji");
      if (mine[emoji]) {
        delete mine[emoji];
      } else {
        mine[emoji] = true;
      }
      store[postId] = mine;
      save(store);
      render();
    });
  });

  render();
});
