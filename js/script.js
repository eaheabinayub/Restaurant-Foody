// Date & Time
setInterval(() => {
  document.getElementById("datetime").innerHTML = new Date().toLocaleString();
}, 1000);

// Counter Animation
let count = 0;
let counter = document.getElementById("counter");

let interval = setInterval(() => {
  count++;
  counter.innerHTML = count;
  if(count === 150) clearInterval(interval);
}, 20);
