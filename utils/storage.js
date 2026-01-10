// storage utilities
export const saveNote = (videoId, note) => {
    // implementation
};
export function getNotes() {
    return new Promise((resolve) => {
        chrome.storage.local.get(["notes"], (res) => {
            resolve(res.notes || []);
        });
    });
}
