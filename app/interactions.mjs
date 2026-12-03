export function activatePreview() {
  const listeners = new AbortController();
  const listen = (target, event, handler) =>
    target.addEventListener(event, handler, { signal: listeners.signal });
  const doc = document.documentElement;
  const themeButton = document.querySelector("#theme-toggle");
  const themeLabel = document.querySelector("#theme-label");
  const menuButton = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#main-nav");
  const toast = document.querySelector("#toast");
  const applyTheme = (theme) => {
    const value = theme === "light" ? "light" : "dark";
    doc.dataset.theme = value;
    doc.classList.toggle("dark", value === "dark");
    themeLabel.textContent = value === "dark" ? "Dark" : "Light";
    themeButton.setAttribute("aria-pressed", String(value === "dark"));
    themeButton.setAttribute(
      "aria-label",
      `Switch to ${value === "dark" ? "light" : "dark"} theme`,
    );
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.content = getComputedStyle(doc)
        .getPropertyValue("--background")
        .trim();
  };
  try {
    applyTheme(localStorage.getItem("fpe-theme") || "dark");
  } catch {
    applyTheme("dark");
  }
  listen(themeButton, "click", () => {
    applyTheme(doc.dataset.theme === "dark" ? "light" : "dark");
    try {
      localStorage.setItem("fpe-theme", doc.dataset.theme);
    } catch {}
  });
  const setMenu = (expanded) => {
    menuButton.setAttribute("aria-expanded", String(expanded));
    nav.classList.toggle("nav-open", expanded);
  };
  listen(menuButton, "click", () =>
    setMenu(menuButton.getAttribute("aria-expanded") !== "true"),
  );
  listen(nav, "click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  listen(document, "keydown", (e) => {
    if (
      e.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false);
      menuButton.focus();
    }
  });
  let toastTimer;
  const announce = (message) => {
    toast.hidden = false;
    toast.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    listen(button, "click", async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        announce("Copied to clipboard");
      } catch {
        const range = document.createRange();
        range.selectNodeContents(target);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        announce("Clipboard unavailable. Text selected for copying.");
      }
    });
  });
  const materialOptions = Array.from(
    document.querySelectorAll("[data-material-src]"),
  );
  const materialPicker = document.querySelector("#material-options");
  listen(materialPicker, "keydown", (event) => {
    const current = materialOptions.indexOf(document.activeElement);
    const offsets = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
    if (current < 0 || !Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    const next =
      materialOptions[
        (current + offsets[event.key] + materialOptions.length) %
          materialOptions.length
      ];
    next.focus();
    next.click();
  });
  const materialImage = document.querySelector("#material-image");
  materialOptions.forEach((button, index) => {
    listen(button, "click", () => {
      materialImage.src = button.dataset.materialSrc;
      materialImage.alt = `${button.dataset.materialName} artwork`;
      document.querySelector("#material-name").textContent =
        button.dataset.materialName;
      document.querySelector("#material-desc").textContent =
        button.dataset.materialDesc;
      document.querySelector("#material-number").textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(materialOptions.length).padStart(2, "0")}`;
      materialOptions.forEach((option) =>
        option.setAttribute("aria-pressed", String(option === button)),
      );
    });
  });
  for (const [id, message] of [
    ["demo-action", "Action confirmed. This control is interactive."],
    ["secondary-action", "Secondary action confirmed."],
    ["text-action", "Text action confirmed."],
  ]) {
    listen(document.getElementById(id), "click", () => {
      document.querySelector("#demo-feedback").textContent = message;
    });
  }
  listen(document.querySelector("#preview-action"), "click", () => {
    document.querySelector("#preview-response").textContent =
      "Project action confirmed.";
  });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const stages = [
    [
      "interaction",
      "fast",
      "standard",
      [{ transform: "translateX(-22px)" }, { transform: "translateX(22px)" }],
    ],
    [
      "transition",
      "slow",
      "emphasized",
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
    ],
    [
      "expression",
      "expressive",
      "emphasized",
      [
        { transform: "rotate(-20deg) scale(.8)" },
        { transform: "rotate(20deg) scale(1.1)" },
      ],
    ],
  ];
  const replayButtons = document.querySelectorAll(".motion-replay");
  const updateMotion = () => {
    replayButtons.forEach((button) => {
      button.disabled = reduced.matches;
    });
    if (reduced.matches)
      document
        .querySelectorAll(".motion-object")
        .forEach((object) =>
          object.getAnimations().forEach((animation) => animation.cancel()),
        );
  };
  listen(reduced, "change", updateMotion);
  updateMotion();
  replayButtons.forEach((button, index) => {
    listen(button, "click", () => {
      if (reduced.matches) return;
      const [name, duration, easing, frames] = stages[index];
      const object = button.parentElement.querySelector(`.${name}`);
      const style = getComputedStyle(doc);
      object.getAnimations().forEach((animation) => animation.cancel());
      object.animate(frames, {
        duration: parseFloat(
          style.getPropertyValue(`--fpe-motion-${duration}`),
        ),
        easing: style.getPropertyValue(`--fpe-ease-${easing}`).trim(),
      });
    });
  });
  return () => {
    listeners.abort();
    clearTimeout(toastTimer);
  };
}
