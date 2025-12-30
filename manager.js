chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    title: "Open as PiP",
    id: "open-as-pip",
    contexts: ["page", "link"],
  });
});

async function messageTab(tabId) {
  if (!tabId) {
    return;
  }
  chrome.tabs.onUpdated.addListener(async () => {
    const tab = await chrome.tabs.get(tabId);
    if (!tab || tab.status !== "complete") {
      return;
    }
    const res = await chrome.tabs.sendMessage(tab.id, { msg: "ping" });
    console.log("response:", res);
  });
}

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
    messageTab(pipWindow.tabs[0].id);
  }
}
chrome.contextMenus.onClicked.addListener(onClick);
