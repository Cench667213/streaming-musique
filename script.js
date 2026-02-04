const player = document.getElementById("player");
const tracks = document.querySelectorAll("#playlist li");

tracks.forEach(track => {
  track.addEventListener("click", () => {
    player.src = track.dataset.src;
    player.play();
  });
});
