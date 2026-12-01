(function () {
  var root = document.querySelector(".dropdown");
  if (!root) return;

  var btn = root.querySelector(".dropdown-toggle");
  var menu = root.querySelector(".dropdown-menu");
  if (!btn || !menu) return;

  function items() {
    return Array.prototype.slice.call(menu.querySelectorAll("a"));
  }

  function isOpen() {
    return btn.getAttribute("aria-expanded") === "true";
  }

  function open() {
    btn.setAttribute("aria-expanded", "true");
    root.classList.add("is-open");
  }

  function close() {
    btn.setAttribute("aria-expanded", "false");
    root.classList.remove("is-open");
  }

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (isOpen()) close();
    else open();
  });

  document.addEventListener("click", function (e) {
    if (!root.contains(e.target)) close();
  });

  root.addEventListener("focusout", function (e) {
    if (!root.contains(e.relatedTarget)) close();
  });

  document.addEventListener("keydown", function (e) {
    var list = items();
    var current = document.activeElement;
    var inMenu = list.indexOf(current) !== -1;

    if (e.key === "Escape" && (isOpen() || root.contains(current))) {
      e.preventDefault();
      close();
      btn.focus();
      return;
    }

    if (e.key === "ArrowDown") {
      if (current === btn || inMenu) {
        e.preventDefault();
        open();
        if (current === btn) list[0] && list[0].focus();
        else list[(list.indexOf(current) + 1) % list.length].focus();
      }
    }

    if (e.key === "ArrowUp") {
      if (current === btn || inMenu) {
        e.preventDefault();
        open();
        if (current === btn) list[list.length - 1] && list[list.length - 1].focus();
        else list[(list.indexOf(current) - 1 + list.length) % list.length].focus();
      }
    }

    if (e.key === "Home" && inMenu) {
      e.preventDefault();
      list[0].focus();
    }

    if (e.key === "End" && inMenu) {
      e.preventDefault();
      list[list.length - 1].focus();
    }
  });
})();
