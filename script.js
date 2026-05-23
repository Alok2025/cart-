let count = 1;

const countText = document.querySelector("#count");
const plusBtn = document.querySelector("#plus-btn");
const minusBtn = document.querySelector("#minus-btn");

plusBtn.addEventListener("click", () => {
  count++;
  countText.textContent = count;
});

minusBtn.addEventListener("click", () => {
  if (count > 1) {
    count--;
    countText.textContent = count;
  }
});