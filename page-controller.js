console.log("page controller initated");

/**
 * @param {Object} msg The JSON payload defined in sendMessage
 * @param {chrome.runtime.MessageSender} sender
 */
chrome.runtime.onMessage.addListener((msg, sender, respond) => {
  console.log("Request from worker", msg);
  respond({ msg: "pong" });
});