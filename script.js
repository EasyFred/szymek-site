// JavaScript działa w przeglądarce. Ten kod liczy kliknięcia przycisku.
let clicks = 0;
document.getElementById("hello").addEventListener("click", () => {
  clicks = clicks + 1;
  document.getElementById("out").textContent = "Kliknięcia: " + clicks;
});
