let count = document.getElementById("count");
let incrementbtn = document.getElementById("increment-btn");
let decrementbtn = document.getElementById("decrement-btn");
let resetbtn = document.getElementById("reset-btn");

let digit_count = 0;

incrementbtn.addEventListener("click", () => {
  digit_count++;
  count.textContent = digit_count;
});

decrementbtn.addEventListener("click", () => {
  digit_count--;
  count.textContent = digit_count;
});

resetbtn.addEventListener("click", () => {
  digit_count = 0;
  count.textContent = digit_count;
});
