(function () {
  "use strict";

  const canvas = document.getElementById("material-flow-background");
  const button = document.getElementById("background-motion-toggle");
  if (!canvas || !button) return;

  const context = canvas.getContext("2d", { alpha: true });
  const canAnimate = Boolean(context && window.requestAnimationFrame && window.cancelAnimationFrame);
  const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const palette = ["169,137,85", "22,140,145", "89,117,131"];
  const isSmallScreen = () => window.innerWidth < 600;
  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = null;
  let lastFrame = 0;
  let running = false;
  let reducedMotion = motionQuery ? motionQuery.matches : false;
  let userPaused = false;

  try {
    userPaused = localStorage.getItem("crema-background-paused") === "true";
  } catch (error) {
    console.error("Could not read the background animation preference:", error);
  }

  const icon = button.querySelector("span");
  const languageText = {
    fa: {
      pause: "توقف پس‌زمینهٔ متحرک",
      resume: "ادامهٔ حرکت پس‌زمینه",
      reduced: "حرکت پس‌زمینه با تنظیم کاهش حرکت سیستم غیرفعال است",
      unavailable: "پس‌زمینهٔ ثابت؛ بوم پشتیبانی نمی‌شود"
    },
    en: {
      pause: "Pause background animation",
      resume: "Resume background animation",
      reduced: "Background animation is disabled by your reduced-motion setting",
      unavailable: "Static background; canvas is unavailable"
    }
  };

  function updateControl() {
    const language = document.documentElement.lang === "en" ? "en" : "fa";
    const label = !canAnimate ? languageText[language].unavailable
      : reducedMotion ? languageText[language].reduced
        : userPaused ? languageText[language].resume : languageText[language].pause;
    button.disabled = !canAnimate || reducedMotion;
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", String(userPaused || reducedMotion || !canAnimate));
    button.title = label;
    if (icon) icon.textContent = userPaused || reducedMotion || !canAnimate ? "▶" : "Ⅱ";
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, isSmallScreen() ? 1.25 : 1.75);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    if (context) context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const maxParticles = isSmallScreen() ? 18 : 38;
    const targetCount = Math.max(12, Math.min(maxParticles, Math.round(width * height / 42000)));
    particles = Array.from({ length: targetCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.7 + Math.random() * 1.1,
      drift: 8 + Math.random() * (isSmallScreen() ? 16 : 32),
      speed: 0.18 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)]
    }));
  }

  function drawGlow(x, y, radius, color, opacity) {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, `rgba(${color},${opacity})`);
    gradient.addColorStop(1, `rgba(${color},0)`);
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  function drawFlowLines(time) {
    const colors = ["169,137,85", "22,140,145", "89,117,131"];
    colors.forEach((color, index) => {
      const baseY = height * (0.2 + index * 0.29);
      const sway = Math.sin(time * 0.32 + index * 1.7) * height * 0.035;
      const gradient = context.createLinearGradient(0, baseY - sway, width, baseY + sway);
      gradient.addColorStop(0, `rgba(${color},0)`);
      gradient.addColorStop(0.48, `rgba(${color},0.12)`);
      gradient.addColorStop(1, `rgba(${color},0)`);
      context.beginPath();
      context.moveTo(-width * 0.08, baseY + sway);
      context.bezierCurveTo(
        width * 0.25, baseY - sway * 1.4,
        width * 0.68, baseY + sway * 1.3,
        width * 1.08, baseY - sway
      );
      context.strokeStyle = gradient;
      context.lineWidth = isSmallScreen() ? 0.65 : 0.9;
      context.stroke();
    });
  }

  function draw(timestamp) {
    if (!running) return;
    frameId = window.requestAnimationFrame(draw);
    if (timestamp - lastFrame < 33) return;
    lastFrame = timestamp;

    const time = timestamp * (isSmallScreen() ? 0.000045 : 0.00006);
    context.clearRect(0, 0, width, height);
    drawGlow(
      width * (0.2 + Math.sin(time * 0.45) * 0.09),
      height * (0.26 + Math.cos(time * 0.31) * 0.08),
      Math.min(width, height) * 0.42,
      palette[0],
      0.105
    );
    drawGlow(
      width * (0.79 + Math.cos(time * 0.37) * 0.08),
      height * (0.68 + Math.sin(time * 0.28) * 0.09),
      Math.min(width, height) * 0.38,
      palette[1],
      0.075
    );
    drawFlowLines(time);

    particles.forEach((particle) => {
      const x = particle.x * width + Math.sin(time * particle.speed + particle.phase) * particle.drift;
      const y = particle.y * height + Math.cos(time * particle.speed * 0.8 + particle.phase) * particle.drift;
      const shimmer = 0.08 + (Math.sin(time * 0.7 + particle.phase) + 1) * 0.045;
      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fillStyle = `rgba(${particle.color},${shimmer})`;
      context.fill();
    });
  }

  function stop() {
    running = false;
    if (frameId !== null) window.cancelAnimationFrame(frameId);
    frameId = null;
  }

  function start() {
    if (running || !canAnimate || reducedMotion || userPaused || document.hidden) return;
    running = true;
    lastFrame = 0;
    frameId = window.requestAnimationFrame(draw);
  }

  button.addEventListener("click", () => {
    if (reducedMotion || !canAnimate) return;
    userPaused = !userPaused;
    try {
      localStorage.setItem("crema-background-paused", String(userPaused));
    } catch (error) {
      console.error("Could not save the background animation preference:", error);
    }
    updateControl();
    if (userPaused) stop();
    else start();
  });

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
  if (motionQuery) {
    const handleMotionChange = (event) => {
      reducedMotion = event.matches;
      updateControl();
      if (reducedMotion) stop();
      else start();
    };
    if (motionQuery.addEventListener) motionQuery.addEventListener("change", handleMotionChange);
    else motionQuery.addListener(handleMotionChange);
  }
  if (window.MutationObserver) {
    new MutationObserver(updateControl).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });
  }

  resize();
  updateControl();
  start();
})();
