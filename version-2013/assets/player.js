function initMoviePlayer(playUrl) {
    var video = document.querySelector("[data-player-video]");
    var overlay = document.querySelector("[data-player-overlay]");
    var button = document.querySelector("[data-player-button]");
    var hlsInstance = null;
    var started = false;

    if (!video || !playUrl) {
        return;
    }

    var start = function() {
        if (started) {
            video.play().catch(function() {});
            return;
        }

        started = true;

        if (overlay) {
            overlay.classList.add("is-hidden");
        }

        if (video.canPlayType("application/vnd.apple.mpegurl")) {
            video.src = playUrl;
            video.play().catch(function() {});
            return;
        }

        if (window.Hls && window.Hls.isSupported()) {
            hlsInstance = new window.Hls({
                enableWorker: true,
                lowLatencyMode: true
            });
            hlsInstance.loadSource(playUrl);
            hlsInstance.attachMedia(video);
            hlsInstance.on(window.Hls.Events.MANIFEST_PARSED, function() {
                video.play().catch(function() {});
            });
            return;
        }

        video.src = playUrl;
        video.play().catch(function() {});
    };

    if (button) {
        button.addEventListener("click", start);
    }

    if (overlay && overlay !== button) {
        overlay.addEventListener("click", start);
    }

    video.addEventListener("click", function() {
        if (!started) {
            start();
        }
    });

    window.addEventListener("beforeunload", function() {
        if (hlsInstance) {
            hlsInstance.destroy();
        }
    });
}
