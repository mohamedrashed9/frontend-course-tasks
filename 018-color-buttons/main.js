// Way 1: Colors

document.querySelector("#red").onclick = function () {
  document.querySelector(".demo").style.color = "red";
};

document.querySelector("#blue").onclick = function () {
  document.querySelector(".demo").style.color = "blue";
};

document.querySelector("#green").onclick = function () {
  document.querySelector(".demo").style.color = "green";
};

//==================================================

// Way 2: Positions

document.querySelectorAll(".ahmed").forEach(function (item) {
  item.onclick = function () {
    document.querySelector(".demo").style.color = item.dataset.color;
    document.querySelector(".demo").style.textAlign = item.dataset.align;
  };
});
