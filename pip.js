chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    title: "Open as PiP",
    id: "open-as-pip",
    contexts: ["page"],
  });
});

async function onClick(_info, tab) {
  if (tab?.url) {
    const pipWindow = await chrome.windows.create({
      width: 600,
      height: 400,
      type: "popup",
      url: tab.url,
      alwaysOnTop: true,
    });
    console.log("new window", pipWindow);
    if (pipWindow?.tabs?.[0]) {
      const tabId = pipWindow.tabs[0].id;
      chrome.tabs.sendMessage(tabId, { msg: "hello world "});
    }
  }
}
chrome.contextMenus.onClicked.addListener(onClick);
