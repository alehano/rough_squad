// The big button of the game: press GO and the planned turn is played.
const v = document.getElementById("v"), go = document.getElementById("go");
if (v && go) {
  v.controls = false;
  go.hidden = false;
  go.addEventListener("click", () => { v.currentTime = 0; v.play().then(() => { go.hidden = true; }, () => { v.controls = true; go.hidden = true; }); });
  v.addEventListener("ended", () => { go.textContent = go.dataset.again; go.hidden = false; });
}
