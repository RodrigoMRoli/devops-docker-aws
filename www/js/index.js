(function () {
  const confetti = document.getElementById("confetti");
  const colors = ["#FF7A7A", "#FFD166", "#7EE787", "#7ADCF6", "#BFA2FF"];
  const count = 18;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("i");
    el.style.left = Math.random() * 100 + "%";
    el.style.background = colors[i % colors.length];
    el.style.transform = "translateY(0) rotate(" + Math.random() * 360 + "deg)";
    el.style.animationDuration = 2 + Math.random() * 2 + "s";
    el.style.animationDelay = Math.random() * 0.6 + "s";
    el.style.opacity = 0;
    confetti.appendChild(el);
  }
  setTimeout(() => confetti.remove(), 5500);
})();
