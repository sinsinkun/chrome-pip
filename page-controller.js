console.log("page controller initated");

/**
 * Documentation: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement
 * @type {HTMLMediaElement[]} 
 */
let videos = document.getElementsByTagName("video");
console.log("page loaded in with videos", videos);

/**
 * 
 * @param {HTMLMediaElement} video
 * @returns {string | undefined} videoSrc
 */
function findVideoSrc(video) {
  const regex = new RegExp(/^http(s)?:\/\//i);
  if (video.src && regex.test(video.src)) {
    console.log("Found video with linkable src", video.src);
    return video.src;
  }
  console.log("video children?", video.children);
  if (video.children.length > 0) {
    for (let i=0; i<video.children.length; i++) {
      const child = video.children[i];
      if (child.tagName === "source") {
        console.log("Found video with source", child);
        return child.src;
      }
    }
  }
  console.log("No src found");
}

if (window.MutationObserver) {
  const observer = new window.MutationObserver(() => {
    videos = document.getElementsByTagName("video");
    console.log("videos found on page:", videos);
    for (let i=0; i<videos.length; i++) {
      const video = videos[i];
      const src = findVideoSrc(video);
      console.log("video src", src);
      chrome.runtime.sendMessage({
        msg: "this page has a video",
        videoSrc: src || "(unknown)"
      });
    }
  });
  observer.observe(document, { childList: true, subtree: true });
}

/**
 * @param {Object} msg The JSON payload defined in sendMessage
 * @param {chrome.runtime.MessageSender} sender
 */
chrome.runtime.onMessage.addListener((msg, _sender, respond) => {
  console.log("Request from worker", msg);
  respond({ msg: "pong" });
});