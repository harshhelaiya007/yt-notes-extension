// content script entry
console.log('YT Notes content script loaded');

function getVideoElement(): HTMLVideoElement | null {
  return document.querySelector("video");
}

function getCurrentTime(): number {
  const video = getVideoElement();
  return video ? Math.floor(video.currentTime) : 0;
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_TIMESTAMP") {
    sendResponse({ time: getCurrentTime() });
  }
});
