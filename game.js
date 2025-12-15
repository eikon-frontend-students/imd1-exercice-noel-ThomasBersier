const colors = [
  "#c82333",
  "#ff6600",
  "#ffd700",
  "#28a745",
  "#007bff",
  "#6f42c1",
  "#e83e8c",
];
let intervalId = null;

const titre = document.getElementById("joyeuxNoel");

titre.addEventListener("mouseenter", () => {
  let i = 0;
  intervalId = setInterval(() => {
    document.body.style.backgroundColor = colors[i];
    i = (i + 1) % colors.length;
  }, 150);
});

titre.addEventListener("mouseleave", () => {
  clearInterval(intervalId);
  document.body.style.backgroundColor = "white";
});
