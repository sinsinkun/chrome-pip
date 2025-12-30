console.log("page controller initated");

/**
 * Documentation: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement
 * @type {HTMLMediaElement[]} 
 */
const videos = document.getElementsByTagName("video");
console.log("videos found on page:", videos);

for (let i=0; i<videos.length; i++) {
  const video = videos[i];
  video.removeAttribute("autoplay");
  video.pause();
}

/**
 * @param {Object} msg The JSON payload defined in sendMessage
 * @param {chrome.runtime.MessageSender} sender
 */
chrome.runtime.onMessage.addListener((msg, _sender, respond) => {
  console.log("Request from worker", msg);
  respond({ msg: "pong" });
});