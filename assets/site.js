document.addEventListener("DOMContentLoaded", function () {
  var toggleButtons = document.querySelectorAll("[data-panel]");

  toggleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var panelId = button.getAttribute("data-panel");
      var panel = document.getElementById(panelId);

      if (!panel) {
        return;
      }

      var isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  var template = document.getElementById("citation-tools");
  document.querySelectorAll(".paper-panel-code").forEach(function (panel) {
    var code = panel.querySelector("code");
    var tools = template.content.cloneNode(true);
    var status = tools.querySelector('[role="status"]');
    var resetTimer;

    tools.querySelector("button").addEventListener("click", async function () {
      clearTimeout(resetTimer);
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = "Copied!";
      } catch {
        var selection = window.getSelection();
        selection.selectAllChildren(code);
        status.textContent = "Text selected. Copy manually.";
      }
      resetTimer = setTimeout(function () {
        status.textContent = "";
      }, 3000);
    });

    panel.prepend(tools);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const links = Array.from(document.querySelectorAll(".section-nav a"));
  const sections = links.map(link => document.querySelector(link.hash));

  function markSection() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const current = atBottom
      ? sections[sections.length - 1]
      : sections.filter(section => section.getBoundingClientRect().top <= 135).pop() || sections[0];

    links.forEach(link => {
      if (link.hash === "#" + current.id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", markSection, { passive: true });
  window.addEventListener("resize", markSection);
  markSection();
});
