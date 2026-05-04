let btn = document.querySelector("#btn");
let h5 = document.querySelector("h5");

let click = 0;
btn.addEventListener("click", function () {
  if (click == 0) {
    h5.innerHTML = "Friend";
    h5.style.color = "green";
    btn.textContent = "Remove Friend";
    click = 1;
  } else {
    h5.innerHTML = "Stranger";
    h5.style.color = "red";
    btn.textContent = "Add Friend";
    click = 0;
  }
});
