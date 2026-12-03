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
  const swapArtwork = (image) => {
    let request = 0;
    let transition;
    return async (source) => {
      const current = ++request;
      if (image.getAttribute("src") === source) return true;
      const decoded = new Image();
      decoded.src = source;
      try {
        await decoded.decode();
      } catch {
        if (current === request) announce("Artwork could not load. Try again.");
        return false;
      }
      if (current !== request || listeners.signal.aborted) return false;

      transition?.cancel();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const previous = image.cloneNode();
        previous.removeAttribute("id");
        previous.removeAttribute("fetchpriority");
        previous.setAttribute("aria-hidden", "true");
        previous.alt = "";
        previous.classList.add("artwork-outgoing");
        image.after(previous);
        transition = previous.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: parseFloat(
            getComputedStyle(doc).getPropertyValue("--fpe-motion-slow"),
          ),
          easing: getComputedStyle(doc)
            .getPropertyValue("--fpe-ease-standard")
            .trim(),
        });
        transition.finished.then(
          () => previous.remove(),
          () => previous.remove(),
        );
      }
      image.src = source;
      return true;
    };
  };
  const displayNumber = (index) =>
    `${String(index + 1).padStart(2, "0")} / ${String(materialOptions.length).padStart(2, "0")}`;
  const materialImage = document.querySelector("#material-image");
  const swapGallery = swapArtwork(materialImage);
  let galleryRequest = 0;
  materialOptions.forEach((button, index) => {
    listen(button, "click", async () => {
      const current = ++galleryRequest;
      materialPicker.setAttribute("aria-busy", "true");
      const { materialSrc, materialName, materialDesc } = button.dataset;
      const changed = await swapGallery(materialSrc);
      if (current !== galleryRequest) return;
      materialPicker.removeAttribute("aria-busy");
      if (!changed) return;
      materialImage.alt = `${materialName} artwork`;
      document.querySelector("#material-name").textContent = materialName;
      document.querySelector("#material-desc").textContent = materialDesc;
      document.querySelector("#material-number").textContent =
        displayNumber(index);
      materialOptions.forEach((option) =>
        option.setAttribute("aria-pressed", String(option === button)),
      );
    });
  });
  const heroImage = document.querySelector("#hero-material");
  const hero = heroImage.closest(".hero");
  const interactivePointer = matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const resetLight = () => {
    hero.style.removeProperty("--art-x");
    hero.style.removeProperty("--art-y");
  };
  listen(hero, "pointermove", (event) => {
    if (!interactivePointer.matches || event.pointerType !== "mouse") return;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty(
      "--art-x",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 16}px`,
    );
    hero.style.setProperty(
      "--art-y",
      `${((event.clientY - bounds.top) / bounds.height - 0.5) * 12}px`,
    );
  });
  listen(hero, "pointerleave", resetLight);
  listen(interactivePointer, "change", resetLight);
  const swapHero = swapArtwork(heroImage);
  let heroIndex = materialOptions.findIndex(
    (option) => option.dataset.materialSrc === heroImage.getAttribute("src"),
  );
  document.querySelectorAll("[data-hero-step]").forEach((button) => {
    listen(button, "click", async () => {
      const index =
        (heroIndex + Number(button.dataset.heroStep) + materialOptions.length) %
        materialOptions.length;
      heroIndex = index;
      const { materialSrc, materialName } = materialOptions[index].dataset;
      if (!(await swapHero(materialSrc))) return;
      document.querySelector("#hero-material-name").textContent = materialName;
      document.querySelector("#hero-material-count").textContent =
        displayNumber(index);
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
