chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    title: "Open as PiP",
    id: "open-as-pip",
    contexts: ["page", "link"],
  });
});

// global variables
let pipTabId = 0;

chrome.runtime.onMessage.addListener((msg, sender, respond) => {
  console.log("received message", msg, sender);
  // pass signals from main tab(s) to pip tab
  if (pipTabId) {
    chrome.tabs.sendMessage(pipTabId, {
      msg: "pass action onto PiP",
      action: msg.action,
      msOffset: 0,
    });
  }
});

chrome.tabs.onUpdated.addListener(async () => {
  if (pipTabId === 0) {
    return;
  }
  const tab = await chrome.tabs.get(pipTabId).catch(e => {
    console.log("Failed to fetch tab from pipTabId", e);
  });
  if (!tab || tab.status !== "complete") {
    return;
  }
  const res = await chrome.tabs.sendMessage(pipTabId, {
    isPip: true,
    msg: "this is the pip tab"
  });
  console.log("response:", res);
});

async function onClick(info, tab) {
  let pipWindow;
  if (info?.linkUrl) {
    pipWindow = await chrome.windows.create({
      width: 600,
      height: 400,
      type: "popup",
      url: info.linkUrl,
    });
  } else if (tab?.url) {
    pipWindow = await chrome.windows.create({
      width: 600,
      height: 400,
      type: "popup",
      url: tab.url,
    });
  }

  if (pipWindow?.tabs?.[0]) {
    pipTabId = pipWindow.tabs[0].id;
  }
}
chrome.contextMenus.onClicked.addListener(onClick);
