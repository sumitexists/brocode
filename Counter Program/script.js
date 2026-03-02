const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const countlabel = document.getElementById("count");

let count = 0;

increaseBtn.onclick = () => {
  count++;
  countlabel.textContent = count;
};

decreaseBtn.onclick = () => {
    count--;
    document.getElementById('myp').textContent = '';
    countlabel.textContent = count;
};
resetBtn.onclick = () => {
  count = 0;
  countlabel.textContent = count;
};
