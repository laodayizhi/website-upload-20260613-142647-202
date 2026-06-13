(function () {
  function initMoviePlayer(playUrl) {
    const video = document.getElementById("moviePlayer");
    const overlay = document.getElementById("playerOverlay");
    const startButton = document.getElementById("playerStart");
    let loaded = false;
    let hls = null;

    if (!video || !overlay || !playUrl) {
      return;
    }

    function setMessage(text) {
      const label = overlay.querySelector("span");
      if (label) {
        label.textContent = text;
      }
    }

    function load() {
      if (loaded) {
        return;
      }
      loaded = true;

      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = playUrl;
      } else if (window.Hls && window.Hls.isSupported()) {
        hls = new window.Hls({
          enableWorker: true,
          lowLatencyMode: true
        });
        hls.loadSource(playUrl);
        hls.attachMedia(video);
      } else {
        setMessage("视频暂时无法播放，请稍后再试");
      }
    }

    function play() {
      load();
      overlay.classList.add("is-hidden");
      const result = video.play();
      if (result && typeof result.catch === "function") {
        result.catch(function () {
          overlay.classList.remove("is-hidden");
        });
      }
    }

    function toggle() {
      if (video.paused) {
        play();
      } else {
        video.pause();
      }
    }

    overlay.addEventListener("click", play);
    if (startButton) {
      startButton.addEventListener("click", play);
    }
    video.addEventListener("click", toggle);
    video.addEventListener("play", function () {
      overlay.classList.add("is-hidden");
    });
    video.addEventListener("ended", function () {
      overlay.classList.remove("is-hidden");
    });
    window.addEventListener("beforeunload", function () {
      if (hls) {
        hls.destroy();
      }
    });
  }

  window.initMoviePlayer = initMoviePlayer;
})();
