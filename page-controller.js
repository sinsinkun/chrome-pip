console.log("page controller initated");

/**
 * Documentation: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement
 * @type {HTMLMediaElement[]} 
 */
let videos = document.getElementsByTagName("video");
let isPip = false;

/**
 * 
 * @param {Object} e
 * @param {string} e.type should be "play"
 * @param {Object} e.target
 * @param {string} e.target.src
 */
function videoPlayingDetected(e) {
  console.log("detected video playing", e);
  chrome.runtime.sendMessage({
    msg: "this page is playing a video",
    action: "play",
    videoSrc: e.target.src,
    isPip,
  });
}

function videoPauseDetected(e) {
  chrome.runtime.sendMessage({
    msg: "this page paused a video",
    action: "pause",
    videoSrc: e.target.src,
    isPip,
  });
}

if (window.MutationObserver) {
  const observer = new window.MutationObserver(() => {
    videos = document.getElementsByTagName("video");
    for (let i=0; i<videos.length; i++) {
      const video = videos[i];
      // remove previously attached event listeners
      video.removeEventListener("play", videoPlayingDetected);
      video.removeEventListener("pause", videoPauseDetected);
      video.addEventListener("play", videoPlayingDetected);
      video.addEventListener("pause", videoPauseDetected);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

/**
 * @param {Object} msg The JSON payload defined in sendMessage
 * @param {chrome.runtime.MessageSender} sender
 */
chrome.runtime.onMessage.addListener((msg, _sender, respond) => {
  console.log("Request from worker", msg);
  if (msg.isPip) {
    isPip = true;
  }
  if (msg.action && videos.length > 0) {
    if (msg.action === "play") {
      videos[0].play();
    }
    if (msg.action === "pause") {
      videos[0].pause();
    }
  }
  respond({ msg: "received" });
});