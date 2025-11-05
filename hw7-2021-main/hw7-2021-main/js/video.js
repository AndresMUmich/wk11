var video = document.querySelector("#player1");

window.addEventListener("load", function() {
	console.log("Good job opening the window")
	video.autoplay = false;
  	video.loop = false;
});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	document.getElementById("volume").innerText = Math.round(video.volume * 100) + "%";
	video.play()	
});

document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause()
});


document.querySelector("#slower").addEventListener("click", function() {
  video.playbackRate *= 0.9;
  console.log("New speed:", video.playbackRate.toFixed(5));

});

document.querySelector("#faster").addEventListener("click", function() {
  video.playbackRate /= 0.9;
  console.log("New speed:", video.playbackRate.toFixed(5));
});

document.querySelector("#skip").addEventListener("click", function() {
  video.currentTime += 10;
  if (video.currentTime >= video.duration) {
        video.currentTime = 0;
        console.log("Went past the end, restarting video.");
    }
    console.log("New location is", video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
  if (video.muted) {
    video.muted = false;
    this.innerText = "Mute";
    console.log("Video unmuted");
  } else {
    video.muted = true;
    this.innerText = "Unmute";
    console.log("Video muted");
  }
});

document.querySelector("#slider").addEventListener("input", function() {
  video.volume = this.value / 100;
  document.getElementById("volume").innerText = Math.round(video.volume * 100) + "%";
  console.log("Volume changed to:", video.volume.toFixed(2));
});

document.querySelector("#vintage").addEventListener("click", function() {
  video.classList.add("oldSchool");
  console.log("Old School style applied");
});

document.querySelector("#orig").addEventListener("click", function() {
  video.classList.remove("oldSchool");
  console.log("Original style restored");
});

