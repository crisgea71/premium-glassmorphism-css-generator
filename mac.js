const els = {
  cursorLight: document.getElementById("cursorLight"),

  previewStage: document.getElementById("previewStage"),
  glassCard: document.getElementById("glassCard"),

  blurRange: document.getElementById("blurRange"),
  opacityRange: document.getElementById("opacityRange"),
  radiusRange: document.getElementById("radiusRange"),
  borderRange: document.getElementById("borderRange"),
  shadowBlurRange: document.getElementById("shadowBlurRange"),
  shadowOpacityRange: document.getElementById("shadowOpacityRange"),

  blurValue: document.getElementById("blurValue"),
  opacityValue: document.getElementById("opacityValue"),
  radiusValue: document.getElementById("radiusValue"),
  borderValue: document.getElementById("borderValue"),
  shadowBlurValue: document.getElementById("shadowBlurValue"),
  shadowOpacityValue: document.getElementById("shadowOpacityValue"),

  miniBlur: document.getElementById("miniBlur"),
  miniShadow: document.getElementById("miniShadow"),

  themeButtons: document.querySelectorAll(".theme-btn"),

  cssOutput: document.getElementById("cssOutput"),
  copyBtn: document.getElementById("copyBtn"),
  copyMessage: document.getElementById("copyMessage"),
  randomizeBtn: document.getElementById("randomizeBtn"),
  resetBtn: document.getElementById("resetBtn"),
  year: document.getElementById("year")
};

const defaultSettings = {
  blur: 18,
  opacity: 24,
  radius: 34,
  border: 34,
  shadowBlur: 48,
  shadowOpacity: 28,
  theme: "aurora"
};

const themes = ["aurora", "neon", "gold", "ice"];

function opacity(value) {
  return (Number(value) / 100).toFixed(2);
}

function getSettings() {
  return {
    blur: Number(els.blurRange.value),
    opacity: Number(els.opacityRange.value),
    radius: Number(els.radiusRange.value),
    border: Number(els.borderRange.value),
    shadowBlur: Number(els.shadowBlurRange.value),
    shadowOpacity: Number(els.shadowOpacityRange.value)
  };
}

function generateCss(settings) {
  return `.glass-card {
  background: rgba(255, 255, 255, ${opacity(settings.opacity)});
  border: 1px solid rgba(255, 255, 255, ${opacity(settings.border)});
  border-radius: ${settings.radius}px;
  box-shadow: 0 18px ${settings.shadowBlur}px rgba(0, 0, 0, ${opacity(settings.shadowOpacity)});
  backdrop-filter: blur(${settings.blur}px);
  -webkit-backdrop-filter: blur(${settings.blur}px);
}`;
}

function updateLabels(settings) {
  els.blurValue.textContent = `${settings.blur}px`;
  els.opacityValue.textContent = opacity(settings.opacity);
  els.radiusValue.textContent = `${settings.radius}px`;
  els.borderValue.textContent = opacity(settings.border);
  els.shadowBlurValue.textContent = `${settings.shadowBlur}px`;
  els.shadowOpacityValue.textContent = opacity(settings.shadowOpacity);

  els.miniBlur.textContent = `${settings.blur}px`;
  els.miniShadow.textContent = `${settings.shadowBlur}px`;
}

function applyGlass() {
  const settings = getSettings();

  els.glassCard.style.background = `rgba(255, 255, 255, ${opacity(settings.opacity)})`;
  els.glassCard.style.border = `1px solid rgba(255, 255, 255, ${opacity(settings.border)})`;
  els.glassCard.style.borderRadius = `${settings.radius}px`;
  els.glassCard.style.boxShadow = `0 18px ${settings.shadowBlur}px rgba(0, 0, 0, ${opacity(settings.shadowOpacity)})`;
  els.glassCard.style.backdropFilter = `blur(${settings.blur}px)`;
  els.glassCard.style.webkitBackdropFilter = `blur(${settings.blur}px)`;

  updateLabels(settings);
  els.cssOutput.textContent = generateCss(settings);
}

function setTheme(theme) {
  themes.forEach((name) => {
    els.previewStage.classList.remove(`theme-${name}`);
  });

  els.previewStage.classList.add(`theme-${theme}`);

  els.themeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });
}

function setControls(settings) {
  els.blurRange.value = settings.blur;
  els.opacityRange.value = settings.opacity;
  els.radiusRange.value = settings.radius;
  els.borderRange.value = settings.border;
  els.shadowBlurRange.value = settings.shadowBlur;
  els.shadowOpacityRange.value = settings.shadowOpacity;

  setTheme(settings.theme);
  applyGlass();
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomize() {
  const randomTheme = themes[randomBetween(0, themes.length - 1)];

  setControls({
    blur: randomBetween(8, 38),
    opacity: randomBetween(12, 42),
    radius: randomBetween(16, 58),
    border: randomBetween(12, 68),
    shadowBlur: randomBetween(24, 92),
    shadowOpacity: randomBetween(12, 46),
    theme: randomTheme
  });
}

async function copyCss() {
  const css = els.cssOutput.textContent;

  try {
    await navigator.clipboard.writeText(css);
    els.copyMessage.textContent = "CSS copied.";
  } catch (error) {
    els.copyMessage.textContent = "Copy failed. Select the CSS manually.";
  }

  setTimeout(() => {
    els.copyMessage.textContent = "";
  }, 2200);
}

function bindRanges() {
  [
    els.blurRange,
    els.opacityRange,
    els.radiusRange,
    els.borderRange,
    els.shadowBlurRange,
    els.shadowOpacityRange
  ].forEach((range) => {
    range.addEventListener("input", applyGlass);
  });
}

function bindThemes() {
  els.themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setTheme(button.dataset.theme);
    });
  });
}

function bindCursorLight() {
  window.addEventListener("pointermove", (event) => {
    els.cursorLight.style.opacity = "1";
    els.cursorLight.style.left = `${event.clientX}px`;
    els.cursorLight.style.top = `${event.clientY}px`;
  });

  window.addEventListener("pointerleave", () => {
    els.cursorLight.style.opacity = "0";
  });
}

function bindCardTilt() {
  els.previewStage.addEventListener("pointermove", (event) => {
    const rect = els.previewStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    els.glassCard.style.transform = `
      rotateX(${y * -8}deg)
      rotateY(${x * 10}deg)
      translateY(-4px)
    `;
  });

  els.previewStage.addEventListener("pointerleave", () => {
    els.glassCard.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
  });
}

function init() {
  if (els.year) {
    els.year.textContent = new Date().getFullYear();
  }

  bindRanges();
  bindThemes();
  bindCursorLight();
  bindCardTilt();

  els.copyBtn.addEventListener("click", copyCss);
  els.randomizeBtn.addEventListener("click", randomize);
  els.resetBtn.addEventListener("click", () => setControls(defaultSettings));

  setControls(defaultSettings);
}

init();