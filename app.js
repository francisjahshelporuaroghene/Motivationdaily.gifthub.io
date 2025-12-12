const quotes = [
  "Believe in yourself",
  "Keep moving forward",
  "Small steps every day",
  "Success starts with effort",
  "Stay focused and positive"
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

newQuote();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}