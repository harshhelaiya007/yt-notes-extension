"use strict";
// content script entry
console.log('YT Notes content script loaded');
function getVideoElement() {
    return document.querySelector("video");
}
function getCurrentTime() {
    const video = getVideoElement();
    return video ? Math.floor(video.currentTime) : 0;
}
// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Content script received message:', message);
    if (message.type === "GET_TIMESTAMP") {
        const time = getCurrentTime();
        console.log('Sending timestamp:', time);
        sendResponse({ time });
    }
});
